"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

// This component contains the client-only logic (using useSearchParams)
function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const [amount, setAmount] = useState("");

  useEffect(() => {
    if (searchParams) {
      setAmount(searchParams.get("amount") || "Unknown Amount");
    }
  }, [searchParams]);

  return (
    <main className="max-w-6xl mx-auto p-10 text-white text-center border m-10 rounded-md bg-gradient-to-tr from-blue-500 to-purple-500">
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold mb-2">Thank you!</h1>
        <h2 className="text-2xl">You successfully sent</h2>
        <div className="bg-white p-2 rounded-md text-purple-500 mt-5 text-4xl font-bold">
          ${amount}
        </div>
      </div>

      {/* Link back to dashboard */}
      <div className="mt-6">
        <Link href="/dashboard">
          <a className="text-xl font-semibold text-blue-500 hover:text-blue-700">
            Go to Dashboard
          </a>
        </Link>
      </div>
    </main>
  );
}

// The outer component wraps the client component in a Suspense boundary.
export default function PaymentSuccess() {
  return (
    <Suspense fallback={<div>Loading Payment Success...</div>}>
      <PaymentSuccessContent />
    </Suspense>
  );
}
