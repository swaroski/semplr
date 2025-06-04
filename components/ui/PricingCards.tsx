"use client"
import { CheckIcon } from "lucide-react";
import Link from "next/link";
import { useUser } from "@clerk/nextjs"; // To check authentication status
import CheckoutButton from "./CheckoutButton";

const tiers = [
  {
    name: "Starter",
    id: "price_1QjT5HDnrRvUTQDeudxqDPQK",
    priceOneTime: "$9.99",
    description: "Kickstart your logo generation journey with credits!",
    features: [
      "50 Logo Generation Credits",
      "Access to all Logo Styles",
      "Fast Response Time",
      "Credits Never Expire!"
    ],
  },
  {
    name: "Pro",
    id: "price_1QjT9KDnrRvUTQDeE5jOGwDf",
    priceMonthly: "$19.99",
    description: "Unlimited creativity with recurring credits every month!",
    features: [
      "250 Logo Generation Credits/Month",
      "Access to All Logo Styles",
      "Priority Support Response Time",
      "Early Access to New Features",
      "Cancel Anytime!*"
    ],
    disclaimer: "*Pro-rated usage applies for cancellations. You will only be charged for the credits you used."
  },
  {
    name: "Premium Credits",
    id: "price_1QjTAKDnrRvUTQDe3Q5s60Wd",
    priceOneTime: "$49.99",
    description: "Maximize your creativity with additional credits!",
    features: [
      "500 Logo Generation Credits",
      "Access to All Logo Styles",
      "Priority Response Time",
      "Credits Never Expire!"
    ],
  },
];



export function PricingCards() {
  const { isSignedIn, user, isLoaded } = useUser(); // Check if the user is signed in

  // Wait until Clerk's state has loaded before rendering
  if (!isLoaded) {
    return null; // Alternatively, you can return a loading indicator if desired
  }

  console.log("isSignedIn:", isSignedIn, "user:", user);

  return (
    <div className="mx-auto grid max-w-md grid-cols-1 gap-8 lg:max-w-4xl lg:grid-cols-3">
      {tiers.map((tier) => (
        <div
          key={tier.id}
          className="flex flex-col justify-between rounded-3xl bg-white p-8 shadow-xl ring-1 ring-gray-900/10 sm:p-10"
        >
          <div>
            <h3
              id={tier.id + tier.name}
              className="text-base font-semibold leading-7 text-indigo-600"
            >
              {tier.name}
            </h3>
            <div className="mt-4 flex items-baseline gap-x-2">
              {tier.priceMonthly ? (
                <span className="text-5xl font-bold tracking-tight text-gray-900">
                  {tier.priceMonthly}
                  <span className="text-base font-semibold leading-7 text-gray-600">/month</span>
                </span>
              ) : (
                <span className="text-5xl font-bold tracking-tight text-gray-900">
                  {tier.priceOneTime}
                </span>
              )}
            </div>
            <p className="mt-6 text-base leading-7 text-gray-600">{tier.description}</p>
            <ul role="list" className="mt-10 space-y-4 text-sm leading-6 text-gray-600">
              {tier.features.map((feature) => (
                <li key={feature} className="flex gap-x-3">
                  <CheckIcon className="h-6 w-5 flex-none text-indigo-600" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>

            {/* Add the disclaimer for the Pro plan */}
            {tier.disclaimer && (
              <p className="mt-5 text-xs text-gray-500">{tier.disclaimer}</p>
            )}
          </div>

          {/* Render either the CheckoutButton or the sign-in link based on authentication */}
          {isSignedIn ? (
            tier.id && <CheckoutButton priceId={tier.id} /> // Stripe checkout
          ) : (
            <Link
              href="/sign-in"
              className="mt-8 block rounded-md bg-indigo-600 px-3.5 py-2 text-center text-sm font-semibold 
              leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 
              focus-visible:outline-offset-2 focus-visible:outline-indigo-600 cursor-pointer disabled:opacity-60"
            >
              Get started
            </Link>
          )}
        </div>
      ))}
    </div>
  );
}

export default PricingCards;
