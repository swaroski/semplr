"use client";

import { Suspense } from "react";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation"; // For retrieving query params
import Link from "next/link";

// This component contains the client-only logic using useSearchParams()
function PaymentFailureContent() {
  const searchParams = useSearchParams();
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (searchParams) {
      setErrorMessage(
        searchParams.get("error_message") || "An error occurred during payment."
      );
    }
  }, [searchParams]);

  return (
    <main className="max-w-6xl mx-auto p-10 text-white text-center border m-10 rounded-md bg-gradient-to-tr from-red-500 to-orange-500">
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold mb-2">Payment Failed</h1>
        <h2 className="text-2xl">Unfortunately, your payment could not be processed.</h2>
        <div className="bg-white p-2 rounded-md text-red-500 mt-5 text-3xl font-bold">
          {errorMessage}
        </div>
      </div>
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

// The outer component wraps the content in a Suspense boundary.
export default function PaymentFailure() {
  return (
    <Suspense fallback={<div>Loading Payment Failure...</div>}>
      <PaymentFailureContent />
    </Suspense>
  );
}
