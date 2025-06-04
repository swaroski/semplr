
/*
// app/create/page.jsx
"use client";

import React, { Suspense, useState } from "react";
import LogoTitle from "./_components/LogoTitle";
import { Button } from "../../components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import LogoDesc from "./_components/LogoDesc";
import LogoPalette from "./_components/LogoPalette";
import LogoDesigns from "./_components/LogoDesigns";
import LogoIdea from "./_components/LogoIdea";
import PricingModel from "./_components/PricingModel";
import { InfiniteMovingCards } from "../../components/ui/infinite-moving-cards";
import testimonials from "../_data/testimonialsData";

export default function CreateLogo() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState();

  const onHandleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    console.log(formData);
  };

  return (
    <div className="mt-28 p-10 border rounded-xl 2xl:mx-72">
      {/ Render steps dynamically /}
      {step === 1 ? (
        <LogoTitle
          onHandleInputChange={(v) => onHandleInputChange("title", v)}
          formData={formData}
        />
      ) : step === 2 ? (
        <LogoDesc
          onHandleInputChange={(v) => onHandleInputChange("desc", v)}
          formData={formData}
        />
      ) : step === 3 ? (
        <LogoPalette
          onHandleInputChange={(v) => onHandleInputChange("palette", v)}
          formData={formData}
        />
      ) : step === 4 ? (
        <LogoDesigns
          onHandleInputChange={(v) => onHandleInputChange("design", v)}
          formData={formData}
        />
      ) : step === 5 ? (
        <LogoIdea
          formData={formData}
          onHandleInputChange={(v) => onHandleInputChange("idea", v)}
        />
      ) : step === 6 ? (
        // Wrap PricingModel in Suspense to fix ForwardRef error
        <Suspense fallback={<div>Loading pricing options...</div>}>
          <PricingModel
            formData={formData}
            onHandleInputChange={(v) => onHandleInputChange("pricing", v)}
          />
        </Suspense>
      ) : null}

      {/ Buttons /}
      <div className="flex items-center justify-between mt-10">
        {step !== 1 && (
          <Button variant="outline" onClick={() => setStep(step - 1)}>
            <ArrowLeft /> Previous
          </Button>
        )}

        <div className="flex-1" />

        {/ Continue Button /}
        <Button onClick={() => setStep(step + 1)}>
          Continue <ArrowRight />
        </Button>
      </div>

      {/ Image Section /}
      {step !== 3 && step !== 4 && (
        <div className="w-full flex justify-center mt-10">
          <div
            className="h-[40rem] rounded-md flex flex-col antialiased bg-white dark:bg-black 
            dark:bg-grid-white/[0.05] items-center 
            justify-center relative overflow-hidden"
          >
            <InfiniteMovingCards items={testimonials} direction="right" speed="slow" />
          </div>
        </div>
      )}
    </div>
  );
}

*/





// app/create/page.jsx
"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import LogoTitle from "./_components/LogoTitle";
import { Button } from "../../components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import LogoDesc from "./_components/LogoDesc";
import LogoPalette from "./_components/LogoPalette";
import LogoDesigns from "./_components/LogoDesigns";
import LogoIdea from "./_components/LogoIdea";
import PricingModel from "./_components/PricingModel";
import { InfiniteMovingCards } from "../../components/ui/infinite-moving-cards";
import testimonials from "../_data/testimonialsData";
import { useUserDetail } from "../_context/UserDetailContext";

export default function CreateLogo() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState();
  const { userDetail } = useUserDetail();
  const router = useRouter();

  useEffect(() => {
    if (!userDetail) return;
    const paidPlans = ["starter_one_time", "pro_monthly", "premium_credits_one_time"];

    if (userDetail.credits <= 0) {
      router.push("/pricing?error=credits");
    } else if (step === 6 && paidPlans.includes(userDetail.subscriptionPlan)) {
      // Skip freemium PricingModel screen
      router.push("/create/logo?type=Paid");
    }
  }, [step, userDetail]);

  const onHandleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <div className="mt-28 p-10 border rounded-xl 2xl:mx-72">
      {/* Render steps dynamically */}
      {step === 1 ? (
        <LogoTitle
          onHandleInputChange={(v) => onHandleInputChange("title", v)}
          formData={formData}
        />
      ) : step === 2 ? (
        <LogoDesc
          onHandleInputChange={(v) => onHandleInputChange("desc", v)}
          formData={formData}
        />
      ) : step === 3 ? (
        <LogoPalette
          onHandleInputChange={(v) => onHandleInputChange("palette", v)}
          formData={formData}
        />
      ) : step === 4 ? (
        <LogoDesigns
          onHandleInputChange={(v) => onHandleInputChange("design", v)}
          formData={formData}
        />
      ) : step === 5 ? (
        <LogoIdea
          formData={formData}
          onHandleInputChange={(v) => onHandleInputChange("idea", v)}
        />
      ) : step === 6 ? (
        <Suspense fallback={<div>Loading pricing options...</div>}>
          <PricingModel
            formData={formData}
            onHandleInputChange={(v) => onHandleInputChange("pricing", v)}
          />
        </Suspense>
      ) : null}

      {/* Buttons */}
      <div className="flex items-center justify-between mt-10">
        {step !== 1 && (
          <Button variant="outline" onClick={() => setStep(step - 1)}>
            <ArrowLeft /> Previous
          </Button>
        )}

        <div className="flex-1" />

        <Button onClick={() => setStep(step + 1)}>
          Continue <ArrowRight />
        </Button>
      </div>

      {/* Image Section */}
      {step !== 3 && step !== 4 && (
        <div className="w-full flex justify-center mt-10">
          <div
            className="h-[40rem] rounded-md flex flex-col antialiased bg-white dark:bg-black 
            dark:bg-grid-white/[0.05] items-center 
            justify-center relative overflow-hidden"
          >
            <InfiniteMovingCards items={testimonials} direction="right" speed="slow" />
          </div>
        </div>
      )}
    </div>
  );
}

