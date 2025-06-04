"use client";

import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

/**
 * Create a Stripe Checkout Session and get the checkout URL.
 */
export const getCheckoutUrl = async (priceId) => {
  const supabase = createClientComponentClient();
  const { data: { user }, error: userError } = await supabase.auth.getUser();

  if (userError || !user) throw new Error("User is not authenticated");

  // Call your Supabase edge function (or REST API) to create a Stripe Checkout session
  const { data, error } = await supabase.functions.invoke("create-checkout-session", {
    body: {
      priceId: priceId,
      successUrl: window.location.origin,
      cancelUrl: window.location.origin,
    },
  });

  if (error) {
    console.error("Error creating checkout session:", error.message);
    throw new Error(error.message);
  }

  const { url } = data;
  if (!url) throw new Error("No checkout URL returned from function");

  console.log("Stripe Checkout URL:", url);
  return url;
};

/**
 * Get a Stripe customer portal link for managing subscriptions.
 */
export const getPortalUrl = async () => {
  const supabase = createClientComponentClient();
  const { data: { user }, error: userError } = await supabase.auth.getUser();

  if (userError || !user) throw new Error("User is not authenticated");

  // Call your Supabase edge function (or REST API) to create the Stripe portal link
  const { data, error } = await supabase.functions.invoke("create-portal-link", {
    body: {
      returnUrl: window.location.origin,
    },
  });

  if (error) {
    console.error("Error creating portal link:", error.message);
    throw new Error(error.message);
  }

  const { url } = data;
  if (!url) throw new Error("No portal URL returned from function");

  console.log("Stripe Portal URL:", url);
  return url;
};
