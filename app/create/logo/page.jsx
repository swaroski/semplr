/*
"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { useUserDetail } from "../../_context/UserDetailContext";

export default function CreateLogoRedirectPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { userDetail } = useUserDetail();

  useEffect(() => {
    const type = searchParams.get("type");

    if (!userDetail) return;

    if (type === "Paid" && userDetail.credits > 0) {
      // 🚀 Automatically redirect to generation page or start generation
      localStorage.setItem("formData", JSON.stringify({ ...userDetail }));
      router.push("/generate-logo?type=Paid");
    } else {
      toast.error("You must upgrade to continue.");
      router.push("/pricing");
    }
  }, [userDetail, searchParams, router]);

  return (
    <div className="flex justify-center items-center min-h-screen">
      <p className="text-xl text-gray-600 animate-pulse">Preparing your logo…</p>
    </div>
  );
}

*/



/*
"use client";

import React from "react";
import PricingModel from "../_components/PricingModel"; // adjust path if needed
import { useUserDetail } from "../../_context/UserDetailContext";

export default function CreateLogoPage() {
  const { userDetail } = useUserDetail();

  return (
    <div className="min-h-screen pt-16 px-4">
      <PricingModel formData={null} />
    </div>
  );
}


*/



"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import PricingModel from "../_components/PricingModel";
import { useUserDetail } from "../../_context/UserDetailContext";

export default function CreateLogoPage() {
  const router = useRouter();
  const { userDetail } = useUserDetail();

  const [readyToRender, setReadyToRender] = useState(false);
  const [isFreeUser, setIsFreeUser] = useState(false);

  useEffect(() => {
    if (!userDetail) return;

    const { subscriptionPlan, credits } = userDetail;
    console.log("📦 [Plan Info]", subscriptionPlan, "Credits:", credits);

    const paidPlans = {
      starter_one_time: "Starter",
      pro_monthly: "Pro",
      premium_credits_one_time: "Premium Credits",
    };

    // 1. Redirect if out of credits
    if (credits <= 0) {
      console.warn("❌ Out of credits — redirecting to /pricing");
      router.replace("/pricing");
      return;
    }

    // 2. Redirect paid users
    if (subscriptionPlan in paidPlans) {
      const modelType = paidPlans[subscriptionPlan];
      console.log("🚀 Paid user detected — redirecting to /generate-logo?type=" + modelType);
      router.replace(`/generate-logo?type=${modelType}`);
      return;
    }

    // 3. Free user — allow PricingModel to render
    if (subscriptionPlan === "free") {
      console.log("🟢 Free user with credits — showing PricingModel");
      setIsFreeUser(true);
      setReadyToRender(true);
    }
  }, [userDetail, router]);

  // ❌ BLOCK ALL RENDERING unless explicitly allowed
  if (!userDetail || !readyToRender) {
    return null;
  }

  // ✅ Show pricing ONLY for free users
  return (
    <div className="min-h-screen pt-16 px-4">
      {isFreeUser && <PricingModel formData={null} />}
    </div>
  );
}
