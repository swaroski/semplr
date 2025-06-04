// components/ui/CheckoutButton.tsx
"use client";

import { useState } from "react";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";

export default function CheckoutButton({ priceId }: { priceId: string }) {
  const { isSignedIn, user } = useUser();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const getEmail = (): string | null => {
    if (user?.primaryEmailAddress?.emailAddress) {
      return user.primaryEmailAddress.emailAddress;
    }
    if (Array.isArray(user?.emailAddresses) && user.emailAddresses.length > 0) {
      return user.emailAddresses[0].emailAddress;
    }
    return null;
  };

  const handleCheckout = async () => {
    if (!isSignedIn || !user) {
      alert("Please log in to continue.");
      return;
    }

    const email = getEmail();
    if (!email) {
      alert("No email found on your account. Please check your Clerk profile.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/create-checkout-session", {
        method: "POST",
        credentials: "include",            // ← This is absolutely required!
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ priceId, email }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error("Server Error:", errorData.error || "Unknown error");
        alert(errorData.error || "An error occurred during checkout.");
        setLoading(false);
        return;
      }

      const { url } = await response.json();
      if (url) {
        window.location.href = url;
      } else {
        alert("Failed to initiate checkout. Please try again.");
      }
    } catch (err) {
      console.error("Error initiating checkout:", err);
      alert("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleCheckout}
      disabled={loading || !isSignedIn}
      className={`mt-8 block rounded-md bg-indigo-600 px-3.5 py-2 text-center text-sm font-semibold 
        leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 
        focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${
          loading ? "opacity-50 cursor-not-allowed" : ""
        }`}
    >
      {loading ? "Processing..." : "Get started"}
    </button>
  );
}
