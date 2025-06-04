// app/api/cancel-subscription/route.ts

import { NextResponse, type NextRequest } from "next/server";
import { getAuth } from "@clerk/nextjs/server";
import { createRouteHandlerClient } from "@supabase/auth-helpers-nextjs";
import Stripe from "stripe";
import { cookies } from "next/headers";

// 0) Fail fast if the Stripe key is missing
if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error("Missing environment variable: STRIPE_SECRET_KEY");
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2025-02-24.acacia",
});

export async function POST(req: NextRequest) {
  try {
    // 1) Authenticate via Clerk
    const { userId } = getAuth(req);
    if (!userId) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    // 2) Initialize Supabase client (server side)
    //    Only pass `cookies`—Supabase URL & key come from env automatically.
    const supabase = createRouteHandlerClient({ cookies });

    // 3) Look up this user’s row in your Supabase “profiles” table
    const { data: profile, error: selectError } = await supabase
      .from("profiles")
      .select("stripe_subscription_id, subscription_status")
      .eq("id", userId)
      .single();

    if (selectError) {
      console.error("Supabase select error:", selectError);
      return NextResponse.json(
        { error: "Could not fetch user profile." },
        { status: 500 }
      );
    }
    if (!profile) {
      return NextResponse.json(
        { error: "User profile not found." },
        { status: 404 }
      );
    }

    // 4) Verify an active subscription exists
    if (profile.subscription_status !== "active") {
      return NextResponse.json(
        { error: "No active subscription to cancel." },
        { status: 400 }
      );
    }

    const stripeSubscriptionId = profile.stripe_subscription_id;
    if (!stripeSubscriptionId) {
      return NextResponse.json(
        { error: "No Stripe subscription ID found." },
        { status: 400 }
      );
    }

    // 5) Cancel the Stripe subscription immediately
    await stripe.subscriptions.update(stripeSubscriptionId, {
      cancel_at_period_end: false,
    });

    // 6) Update Supabase so that subscription_status is now “canceled”
    const { error: updateError } = await supabase
      .from("profiles")
      .update({
        subscription_status: "canceled",
        subscription_plan: null,
        subscription_credits: 0,
        subscription_expiration: null,
      })
      .eq("id", userId);

    if (updateError) {
      console.error("Supabase update error:", updateError);
      return NextResponse.json(
        { error: "Failed to update subscription status." },
        { status: 500 }
      );
    }

    // 7) Return success
    return NextResponse.json(
      { message: "Subscription canceled successfully." },
      { status: 200 }
    );
  } catch (err: any) {
    console.error("Error in cancel-subscription route:", err);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
