"use client";

import Link from "next/link";

export default function CancelSubscriptionSuccessPage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-[70vh] p-6">
      <h1 className="text-3xl font-bold mb-4">Subscription Canceled</h1>
      <p className="text-gray-600 mb-2">
        Your subscription has been successfully canceled.
      </p>
      <p className="text-gray-600 mb-8">
        You can still use your credits until the end of your billing period.
      </p>

      <Link
        href="/dashboard"
        className="px-6 py-3 bg-blue-600 text-white rounded shadow hover:bg-blue-700 transition"
      >
        Go to Dashboard
      </Link>
    </main>
  );
}