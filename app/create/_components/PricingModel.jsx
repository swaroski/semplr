

// File: app/create/_components/PricingModel.jsx
"use client";

import React, { useEffect, useState, useContext } from "react";
import HeadingDescription from "./HeadingDescription";
import Lookup from "../../_data/Lookup";
import Image from "next/image";
import { Button } from "../../../components/ui/button";
import { SignInButton, useUser } from "@clerk/nextjs";
import Link from "next/link";
import { UserDetailContext } from "../../_context/UserDetailContext";

function PricingModel({ formData }) {
  const { user, isLoaded } = useUser();
  const { userDetail } = useContext(UserDetailContext);

  // ⛔ Wait until userDetail is ready
  if (!user || !userDetail?.subscriptionPlan) {
    console.log("Subscription plan is :", userDetail?.subscriptionPlan);
    return (
      <div className="text-center mt-10">
        <p className="text-gray-500">Loading your plan details...</p>
      </div>
    );
  }

  // Store formData to localStorage
  useEffect(() => {
    if (formData?.title && typeof window !== "undefined") {
      console.log("⚙️ [CLIENT] Storing logoFormData to localStorage:", formData);
      localStorage.setItem("logoFormData", JSON.stringify(formData));
    }
  }, [formData]);

  return (
    <div className="">
      <HeadingDescription
        title={Lookup.LogoPricingModelTitle}
        description={Lookup.LogoPricingModelDesc}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-5">
        {Lookup.pricingOption.map((pricing, index) => (
          <div
            key={index}
            className="flex flex-col items-center p-5 border rounded-xl"
          >
            <Image
              src={pricing.icon}
              alt={pricing.title}
              width={60}
              height={60}
            />
            <h2 className="font-medium text-2xl">{pricing.title}</h2>

            <div>
              {pricing.features.map((feature, idx) => (
                <h2 className="text-lg mt-3" key={idx}>
                  {feature}
                </h2>
              ))}
            </div>

            {user ? (
              <Link href={"/generate-logo?type=" + pricing.title}>
                <Button
                  className="mt-5"
                  onClick={() =>
                    console.log(
                      "⚙️ [CLIENT] User clicked Generate Now for plan:",
                      pricing.title
                    )
                  }
                >
                  {pricing.button}
                </Button>
              </Link>
            ) : (
              <SignInButton
                mode="modal"
                forceRedirectUrl={"/generate-logo?type=" + pricing.title}
              >
                <Button
                  className="mt-5"
                  onClick={() =>
                    console.log(
                      "⚙️ [CLIENT] User clicked Sign‐In to generate for plan:",
                      pricing.title
                    )
                  }
                >
                  {pricing.button}
                </Button>
              </SignInButton>
            )}
          </div>
        ))}
      </div>

      {/* 💡 Upgrade Prompt if Freemium user has 0 credits */}
      {user && userDetail?.subscriptionplan === "free" && userDetail?.credits === 0 && (
        <div className="bg-yellow-100 border border-yellow-300 text-yellow-800 mt-10 p-5 rounded-xl text-center">
          <h2 className="text-xl font-semibold">
            You’ve used all 5 free credits.
          </h2>
          <p className="mt-2">Upgrade to continue generating logos without limits.</p>
          <Link href="/pricing">
            <Button className="mt-4">Upgrade Now</Button>
          </Link>
        </div>
      )}

      {/* 🔁 General Upgrade CTA */}
      <div className="mt-10 font-bold justify-center text-center">
        <p>If you want to buy more credits, click here:</p>
        <Link href="/pricing">
          <Button
            onClick={() =>
              console.log("⚙️ [CLIENT] User clicked Upgrade Now")
            }
            className="mt-2"
          >
            + Upgrade Now
          </Button>
        </Link>
      </div>
    </div>
  );
}

export default PricingModel;
