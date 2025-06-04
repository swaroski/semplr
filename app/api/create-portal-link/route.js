import { NextResponse } from "next/server";
import Stripe from "stripe";
import { createClient } from "@supabase/supabase-js";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export async function POST(req) {
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY
    );

    const authHeader = req.headers.get("Authorization");
    const jwt = authHeader?.split(" ")[1];
    const { data: { user }, error } = await supabase.auth.getUser(jwt);

    if (error || !user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    // Retrieve the customer ID from your DB if stored
    // Example: Assuming you store customerId in your users table
    const { data: dbUser } = await supabase
      .from("users")
      .select("stripeCustomerId")
      .eq("uid", user.id)
      .single();

    if (!dbUser?.stripeCustomerId) {
      return NextResponse.json({ error: "No Stripe customer ID" }, { status: 400 });
    }

    const session = await stripe.billingPortal.sessions.create({
      customer: dbUser.stripeCustomerId,
      return_url: process.env.NEXT_PUBLIC_SITE_URL,
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Error creating portal link:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
