// app/api/create-checkout-session/route.ts
import { NextResponse, type NextRequest } from "next/server";
import Stripe from "stripe";
import { getAuth } from "@clerk/nextjs/server";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-02-24.acacia",
});

// 1. Valid price IDs for your Stripe products
const ONE_TIME_PRICES = new Set([
  "price_1QjT5HDnrRvUTQDeudxqDPQK", // Starter $9.99
  "price_1QjTAKDnrRvUTQDe3Q5s60Wd", // Premium $49.99
]);

const SUBSCRIPTION_PRICES = new Set([
  "price_1QjT9KDnrRvUTQDeE5jOGwDf", // Pro $19.99/month
]);

// 2. Map priceId → metadata for webhook use
const PRICE_METADATA: Record<
  string,
  { plan: string; credits: number; amount: string; period?: string }
> = {
  "price_1QjT5HDnrRvUTQDeudxqDPQK": {
    plan: "starter_one_time",
    credits: 50,
    amount: "9.99",
  },
  "price_1QjTAKDnrRvUTQDe3Q5s60Wd": {
    plan: "premium_credits_one_time",
    credits: 250,
    amount: "49.99",
  },
  "price_1QjT9KDnrRvUTQDeE5jOGwDf": {
    plan: "pro_monthly",
    credits: 100,
    amount: "19.99",
    period: "monthly",
  },
};

export async function POST(req: NextRequest) {
  // 3. Clerk auth
  const { userId } = getAuth(req);
  if (!userId) {
    return NextResponse.json({ error: "Not authenticated (Clerk)" }, { status: 401 });
  }

  // 4. Parse body
  let body: { priceId?: string; email?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { priceId, email } = body || {};
  if (!priceId || !email) {
    return NextResponse.json({ error: "Missing priceId or email" }, { status: 400 });
  }

  // 5. Determine mode
  let mode: "payment" | "subscription";
  if (ONE_TIME_PRICES.has(priceId)) {
    mode = "payment";
  } else if (SUBSCRIPTION_PRICES.has(priceId)) {
    mode = "subscription";
  } else {
    return NextResponse.json({ error: "Invalid priceId" }, { status: 400 });
  }

  // 6. Retrieve metadata
  const priceMeta = PRICE_METADATA[priceId];
  if (!priceMeta) {
    return NextResponse.json({ error: "Metadata missing for priceId" }, { status: 400 });
  }

  // 7. Create Stripe checkout session
  try {
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL!;
    const session = await stripe.checkout.sessions.create({
      mode,
      payment_method_types: ["card"],
      line_items: [{ price: priceId, quantity: 1 }],
      customer_email: email,
      metadata: {
        uid: userId,
        plan: priceMeta.plan,
        credits: priceMeta.credits.toString(),
        amount: priceMeta.amount,
        ...(priceMeta.period ? { period: priceMeta.period } : {}),
      },
      success_url: `${siteUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/pricing`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err: any) {
    console.error("Stripe error:", err);
    return NextResponse.json(
      { error: err.message || "Stripe checkout creation failed" },
      { status: 500 }
    );
  }
}
