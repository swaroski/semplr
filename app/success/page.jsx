// app/success/page.jsx
"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";

export default function SuccessPage() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");

  useEffect(() => {
    if (sessionId) {
      console.log("Stripe session ID:", sessionId);
      // Optionally: fetch session details from Stripe
    }
  }, [sessionId]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-3xl font-bold text-green-600">Payment Successful!</h1>
      <p className="mt-4 text-gray-600">Thank you for your purchase.</p>
      {sessionId && (
        <p className="text-sm mt-2 text-gray-400">Session ID: {sessionId}</p>
      )}
    </div>
  );
}
