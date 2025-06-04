

//app/api/stripe/checkout/route
import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

// Initialize Stripe with your secret key
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: "2025-02-24.acacia",
});

// Replace this with your actual Pro subscription price ID from Stripe
const PRO_SUBSCRIPTION_PRICE_ID = "price_1QjT9KDnrRvUTQDeE5jOGwDf";

// Define the POST handler
export async function POST(request: NextRequest) {
  try {
    // Parse the incoming JSON request
    const { priceId, userId } = await request.json();

    // Validate the presence of priceId and userId
    if (!priceId || typeof priceId !== "string" || !userId || typeof userId !== "string") {
      console.error("Invalid or missing priceId or userId in request body:", priceId, userId);
      return NextResponse.json(
        { error: "Invalid or missing priceId or userId." },
        { status: 400 }
      );
    }

    // Check if this price corresponds to the Pro plan (subscription)
    const isProSubscription = priceId === PRO_SUBSCRIPTION_PRICE_ID;

    // Determine the mode based on whether it's a subscription
    const mode = isProSubscription ? "subscription" : "payment";

    // Create a Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode,
      //success_url: `${request.headers.get("origin")}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      success_url: `${process.env.NEXT_PUBLIC_SITE_URL}/payment-success`,
      cancel_url: `${request.headers.get("origin")}/payment-failure?error_message=Payment+failed+due+to+some+error`,
      client_reference_id: userId, // Pass userId here
      metadata: {
    uid: userId, // 👈 Add UID to metadata
      },
    });

    console.log("Stripe Checkout Session created successfully:", session.id);

    // Respond with the session URL
    return NextResponse.json({ url: session.url }, { status: 200 });
  } catch (error: any) {
    console.error("Error creating Stripe Checkout Session:", error.message || error);

    // Respond with an error message
    return NextResponse.json(
      { error: "Failed to create Stripe session." },
      { status: 500 }
    );
  }
}
