
// /lib/stripeUtils.js

export const getPortalUrl = async () => {
  try {
    const response = await fetch("/api/create-portal-link", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || "Failed to create portal link");
    }

    const { url } = await response.json();
    console.log("Stripe Portal URL:", url);
    return url;
  } catch (error) {
    console.error("Error creating portal link:", error);
    throw error;
  }
};

export const getCheckoutUrl = async (priceId) => {
  try {
    const response = await fetch("/api/create-checkout-session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ priceId }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || "Failed to create checkout session");
    }

    const { url } = await response.json();
    console.log("Stripe Checkout URL:", url);
    return url;
  } catch (error) {
    console.error("Error creating checkout session:", error);
    throw error;
  }
};
