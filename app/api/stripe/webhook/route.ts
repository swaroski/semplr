// app/api/stripe/checkout/webhook/route.jsx
import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { supabase } from "../../../../lib/supabaseClient";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2025-02-24.acacia",
});

export async function POST(req) {
  console.log("Received a POST request at /api/stripe/checkout/webhook");

  const sig = req.headers.get("stripe-signature");
  if (!sig) {
    console.error("Missing Stripe signature header");
    return NextResponse.json({ error: "Missing Stripe signature" }, { status: 400 });
  }

  const rawBody = await req.text();

  let event;
  try {
    event = stripe.webhooks.constructEvent(
      rawBody,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET || ""
    );
    console.log("Webhook verified. Event type:", event.type);
  } catch (err) {
    console.error("Error verifying Stripe webhook:", err.message);
    return NextResponse.json({ error: "Webhook signature verification failed" }, { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed": {
      console.log("Handling checkout.session.completed");
      const session = event.data.object;
      const uid = session.metadata?.uid;
      const mode = session.mode;
      const metadata = session.metadata;

      if (!uid) {
        console.error("Missing UID in session");
        return NextResponse.json({ error: "No UID found" }, { status: 400 });
      }

      if (mode === "payment") {
        await handleOneTimePayment(uid, metadata);
      } else if (mode === "subscription" && typeof session.subscription === "string") {
        await handleSubscription(uid, session.subscription, metadata);
      }
      break;
    }

    case "invoice.payment_succeeded": {
      console.log("Handling invoice.payment_succeeded");
      const invoice = event.data.object;
      await handleRecurringPayment(invoice.customer, invoice.subscription);
      break;
    }

    case "customer.subscription.deleted": {
      console.log("Handling customer.subscription.deleted");
      const subscription = event.data.object;
      await handleSubscriptionCancellation(subscription.customer, subscription.id);
      break;
    }

    default:
      console.warn("Unhandled event type:", event.type);
  }

  return NextResponse.json({ received: true }, { status: 200 });
}

async function handleOneTimePayment(uid, metadata) {
  try {
    const { data: user, error: userError } = await supabase
      .from("users")
      .select("*")
      .eq("id", uid)
      .single();

    if (userError || !user) {
      console.warn("No user found for UID:", uid);
      return;
    }

    const creditsToAdd = parseInt(metadata?.credits || "50", 10);
    await supabase
      .from("users")
      .update({
        credits: (user.credits || 0) + creditsToAdd,
        subscriptionplan: metadata?.plan || "starter_one_time", // ✅ update plan
       })
      .eq("id", uid);

    await supabase.from("payments").insert({
      user_id: uid,
      amount: parseFloat(metadata?.amount || "0"),
      status: "succeeded",
      created_at: new Date().toISOString(),
      type: "one_time",
      product_id: metadata?.product_id || null,
    });

    console.log(`Added ${creditsToAdd} credits to user ${uid}`);
  } catch (error) {
    console.error("Error in handleOneTimePayment:", error.message);
  }
}

async function handleSubscription(uid, subscriptionId, metadata) {
  try {
    const { data: user, error: userError } = await supabase
      .from("users")
      .select("*")
      .eq("id", uid)
      .single();

    if (userError || !user) {
      console.warn("No user found for UID:", uid);
      return;
    }

    const plan = metadata?.plan || "basic";
    const credits = parseInt(metadata?.credits || "0", 10);
    const subscriptionPeriod = metadata?.period || "monthly";

    const expirationDate = new Date();
    if (subscriptionPeriod === "monthly") expirationDate.setMonth(expirationDate.getMonth() + 1);
    if (subscriptionPeriod === "yearly") expirationDate.setFullYear(expirationDate.getFullYear() + 1);

    await supabase.from("subscriptions").insert({
      user_id: uid,
      subscription_id: subscriptionId,
      status: "active",
      plan,
      credits,
      subscription_period: subscriptionPeriod,
      expiration_date: expirationDate.toISOString(),
      created_at: new Date().toISOString(),
    });

    await supabase.from("users").update({
      subscriptionplan: plan,
      credits: (user.credits || 0) + credits,
    }).eq("id", uid);

    await supabase.from("payments").insert({
      user_id: uid,
      amount: parseFloat(metadata?.amount || "0"),
      status: "succeeded",
      created_at: new Date().toISOString(),
      type: "subscription",
      product_id: metadata?.product_id || null,
      subscription_id: subscriptionId,
      subscription_period: subscriptionPeriod,
      expiration_date: expirationDate.toISOString(),
    });

    console.log(`Added ${credits} subscription credits to user ${uid}`);
  } catch (error) {
    console.error("Error in handleSubscription:", error.message);
  }
}

async function handleRecurringPayment(customerId, subscriptionId) {
  try {
    const { data: user, error: userError } = await supabase
      .from("users")
      .select("*")
      .eq("id", customerId)
      .single();

    if (userError || !user) {
      console.warn("No user found with customerId:", customerId);
      return;
    }

    const { data: subscription, error: subError } = await supabase
      .from("subscriptions")
      .select("*")
      .eq("user_id", user.id)
      .eq("subscription_id", subscriptionId)
      .single();

    if (subError || !subscription) {
      console.warn("Subscription not found for ID:", subscriptionId);
      return;
    }

    await supabase.from("payments").insert({
      user_id: user.id,
      subscription_id: subscriptionId,
      status: "succeeded",
      created_at: new Date().toISOString(),
      type: "recurring",
      subscription_period: subscription.subscription_period,
      expiration_date: subscription.expiration_date,
      amount: 0
    });

    const expiration = new Date(subscription.expiration_date);
    if (subscription.subscription_period === "monthly") expiration.setMonth(expiration.getMonth() + 1);
    if (subscription.subscription_period === "yearly") expiration.setFullYear(expiration.getFullYear() + 1);

    await supabase.from("subscriptions").update({
      expiration_date: expiration.toISOString(),
    }).eq("id", subscription.id);

    await supabase.from("users").update({
      credits: (user.credits || 0) + subscription.credits,
    }).eq("id", user.id);

    console.log("Updated subscription expiration for user:", user.id);
  } catch (error) {
    console.error("Error in handleRecurringPayment:", error.message);
  }
}

async function handleSubscriptionCancellation(customerId, subscriptionId) {
  try {
    const { data: user, error: userError } = await supabase
      .from("users")
      .select("*")
      .eq("id", customerId)
      .single();

    if (userError || !user) {
      console.warn("No user found for customerId:", customerId);
      return;
    }

    const { data: subscription, error: subError } = await supabase
      .from("subscriptions")
      .select("*")
      .eq("user_id", user.id)
      .eq("subscription_id", subscriptionId)
      .single();

    if (subError || !subscription) {
      console.warn("Subscription not found for ID:", subscriptionId);
      return;
    }

    await supabase.from("subscriptions").update({
      status: "canceled",
      canceled_at: new Date().toISOString(),
    }).eq("id", subscription.id);

    await supabase.from("users").update({
      subscriptionplan: null,
      credits: Math.max((user.credits || 0) - subscription.credits, 0),
    }).eq("id", user.id);

    console.log("Subscription canceled and credits adjusted for user:", user.id);
  } catch (error) {
    console.error("Error in handleSubscriptionCancellation:", error.message);
  }
}
