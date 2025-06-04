//app/payment-success/page.tsx

"use client";

import Link from "next/link";
import { SignedIn, SignedOut } from "@clerk/nextjs";

export default function PaymentSuccessPage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-[60vh] bg-gray-50 px-6">
      <SignedIn>
        <div className="bg-white p-8 shadow-lg rounded-md text-center max-w-md w-full">
          <h1 className="text-2xl font-bold text-green-600 mb-4">
            Payment Successful!
          </h1>
          <p className="text-gray-700">
            Thank you for your purchase. Your payment has been processed.
          </p>

          <div className="flex flex-col md:flex-row gap-4 mt-6 justify-center">
            <Link
              href="/dashboard"
              className="px-6 py-3 bg-blue-600 text-white rounded shadow hover:bg-blue-700 transition"
            >
              Go to Dashboard
            </Link>
            <Link
              href="/create"
              className="px-6 py-3 bg-green-600 text-white rounded shadow hover:bg-green-700 transition"
            >
              Create a Logo
            </Link>
          </div>
        </div>
      </SignedIn>

      <SignedOut>
        <div className="text-center text-red-600">
          Please sign in to access your purchase details.
        </div>
      </SignedOut>
    </main>
  );
}
