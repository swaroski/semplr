"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUserDetail } from "../../../_context/UserDetailContext";
import PricingModel from "./PricingModel";

export default function SelectModelPlan({ formData, onHandleInputChange }) {
  const { userDetail } = useUserDetail();
  const router = useRouter();

  const credits = userDetail?.credits || 0;
  const plan = userDetail?.subscriptionPlan || "free";

  const isPaidPlan = ["starter_one_time", "pro_monthly", "premium_credits_one_time"].includes(plan);

  useEffect(() => {
    if (!isPaidPlan && credits === 0) {
      router.push("/pricing"); // 👈 Redirect Free users with 0 credits
    }
  }, [credits, plan]);

  if (isPaidPlan) {
    return (
      <div className="text-center mt-10">
        <h2 className="text-2xl font-semibold">You're on a paid plan!</h2>
        <p className="text-gray-600">Click continue to generate logos using your available credits.</p>
      </div>
    );
  }

  return (
    <PricingModel
      formData={formData}
      onHandleInputChange={onHandleInputChange}
    />
  );
}
