/*
//app/generate-logo/GenerateLogoClient
"use client";

import React, { useContext, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { UserDetailContext } from "../_context/UserDetailContext";
import Lookup from "../_data/Lookup";
import Prompt from "../_data/Prompt";
import axios from "axios";
import Image from "next/image";
import { DownloadIcon, LayoutDashboard, LoaderIcon } from "lucide-react";
import { Button } from "../../components/ui/button";
import { supabase } from "../../lib/supabaseClient";
import { toast } from "sonner";
import Link from "next/link";

export default function GenerateLogoClient() {
  const { userDetail, setUserDetail } = useContext(UserDetailContext);
  const [formData, setFormData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [logoImage, setLogoImage] = useState(null);
  const [imageFormat, setImageFormat] = useState("png");

  // useSearchParams must be used in a component rendered within a Suspense boundary.
  const searchParams = useSearchParams();
  const modelType = searchParams.get("type");

  // Retrieve form data from localStorage when user details are available.
  useEffect(() => {
    console.log("userDetail in GenerateLogoClient:", userDetail);
    if (typeof window !== "undefined") {
    const storage = localStorage.getItem("formData");
    if (storage) {
      const parsed = JSON.parse(storage);
      setFormData(parsed);
      console.log("Form data from storage:", parsed);
    } else {
      console.log("No formData in localStorage");
    }
  }
  }, [userDetail]);

  // When formData is available, trigger the logo generation.
  useEffect(() => {
    if (formData && formData.title && formData.title.length > 0) {
      console.log("Executing GenerateAILogo");
      GenerateAILogo();
    }
  }, [formData]);

  // Once a logo image is generated, clear localStorage and update credits if needed.
  useEffect(() => {
  if (typeof window !== "undefined" && logoImage) {
    localStorage.clear();
    if (modelType !== "Free") {
      const newCredits = Math.max(Number(userDetail.credits) - 1, 0);
      setUserDetail((prev) => ({
        ...prev,
        credits: newCredits,
      }));

      // 🔥 Update credits in Supabase
      const updateCreditsInSupabase = async () => {
        const { error } = await supabase
          .from("users")
          .update({ credits: newCredits })
          .eq("id", userDetail.id);

        if (error) {
          console.error("Failed to update credits in Supabase:", error);
          toast.error("Failed to update credits. Please try again.");
        } else {
          console.log("Credits updated in Supabase!");
        }
      };

      updateCreditsInSupabase();
    }
  }
}, [logoImage]);


  // Function to generate the AI logo via API call.
  const GenerateAILogo = async () => {
    if (modelType !== "Free" && userDetail && userDetail.credits <= 0) {
      console.log("Not Enough Credits");
      toast.error("Not enough credits!");
      return;
    }

    setLoading(true);

    const PROMPT = Prompt.LOGO_PROMPT
      .replace("{logoTitle}", formData && formData.title)
      .replace("{logoDesc}", formData && formData.desc)
      .replace("{logoColor}", formData && formData.palette)
      .replace("{logoIdea}", formData && formData.idea)
      .replace(
        "{logoDesign}",
        formData && formData.design && formData.design.title
      )
      .replace(
        "{logoPrompt}",
        formData && formData.design && formData.design.prompt
      );

    console.log("Generated Prompt:", PROMPT);

    try {
      // Generate Logo using AI model and save to Firestore.
      const result = await axios.post("/api/ai-logo-model", {
        prompt: PROMPT,
        uid: userDetail && userDetail.id,
        title: formData && formData.title,
        desc: formData && formData.desc,
        type: modelType,
        userCredits: userDetail && userDetail.credits,
      });
      console.log("API response:", result.data);
      setLogoImage(result.data && result.data.image);
      console.log("Set logo image:", result.data && result.data.image);
    } catch (error) {
      console.error("Error generating logo:", error);
      toast.error("Failed to generate logo. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Function to handle downloading the generated logo.
  const onDownload = () => {
    if (!logoImage) return;
    const link = document.createElement("a");
    link.href = logoImage;
    link.download = `generated-logo.${imageFormat}`;
    link.click();
  };

  return (
    <main className="mt-16 flex flex-col items-center justify-center">
      {/ Main Page Header /}
      <header className="w-full text-center">
        <h1 className="text-4xl font-bold text-primary">
          Generate Your AI Logo
        </h1>
      </header>

      {/ Loading Section /}
      {loading && (
        <section className="flex flex-col items-center mt-6">
          <h2 className="text-2xl text-gray-500 mb-2">
            {Lookup.LoadingWaitTitle}
          </h2>
          <p className="text-xl text-gray-500">{Lookup.LoadingWaitDesc}</p>
          <LoaderIcon className="animate-spin" />
          <Image
            src="/loading.gif"
            alt="Loading animation"
            width={200}
            height={200}
            className="mt-6"
          />
          <h2 className="mt-2 font-medium text-2xl text-gray-500">
            Do Not Refresh!
          </h2>
        </section>
      )}

      {/ Generated Logo Section /}
      {logoImage && (
        <article className="mt-8 w-full max-w-xl text-center">
          <header>
            <h2 className="text-3xl font-semibold mb-4">
              Your AI Generated Logo
            </h2>
          </header>
          <figure className="mb-4">
            <Image
              src={logoImage}
              alt="AI Generated logo"
              width={300}
              height={300}
              className="rounded-xl"
            />
          </figure>
          <section className="mt-4">
            <label htmlFor="format" className="block text-lg mb-2">
              Select image format:
            </label>
            <select
              id="format"
              value={imageFormat}
              onChange={(e) => setImageFormat(e.target.value)}
              className="p-2 border rounded-lg"
            >
              <option value="png">PNG</option>
              <option value="jpg">JPG</option>
              <option value="svg">SVG</option>
              <option value="webp">WEBP</option>
            </select>
          </section>
          <section className="mt-4 flex flex-col gap-4 items-center">
            <Button onClick={onDownload} className="flex items-center gap-2">
              <DownloadIcon /> Download
            </Button>
            <Link href="/dashboard">
              <Button variant="outline">
                <LayoutDashboard /> Dashboard
              </Button>
            </Link>
          </section>
        </article>
      )}
    </main>
  );
}
*/ 





// app/generate-logo/GenerateLogoClient.jsx


"use client";

import React, { useContext, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { UserDetailContext } from "../_context/UserDetailContext";
import Lookup from "../_data/Lookup";
import Prompt from "../_data/Prompt";
import axios from "axios";
import Image from "next/image";
import { DownloadIcon, LayoutDashboard, LoaderIcon } from "lucide-react";
import { Button } from "../../components/ui/button";
import { toast } from "sonner";
import Link from "next/link";

export default function GenerateLogoClient() {
  const { userDetail, setUserDetail } = useContext(UserDetailContext);
  const [formData, setFormData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [logoImage, setLogoImage] = useState(null);
  const [imageFormat, setImageFormat] = useState("png");

  // useSearchParams must be used in a component rendered within a Suspense boundary.
  const searchParams = useSearchParams();
  const modelType = searchParams.get("type");

  // Retrieve form data from localStorage when user details are available.
  useEffect(() => {
    console.log("userDetail in GenerateLogoClient:", userDetail);
    if (typeof window !== "undefined") {
    const storage = localStorage.getItem("formData");
    if (storage) {
      const parsed = JSON.parse(storage);
      setFormData(parsed);
      console.log("Form data from storage:", parsed);
    } else {
      console.log("No formData in localStorage");
    }
  }
  }, [userDetail]);

  // When formData is available, trigger the logo generation.
  useEffect(() => {
    if (formData && formData.title && formData.title.length > 0) {
      console.log("Executing GenerateAILogo");
      GenerateAILogo();
    }
  }, [formData]);

  // Once a logo image is generated, clear localStorage and update credits if needed.
  useEffect(() => {
    if (typeof window !== "undefined" && logoImage) {
      localStorage.clear();
      if (modelType !== "Free") {
        setUserDetail((prev) => ({
          ...prev,
          credits: Number(prev.credits) - 1,
        }));
      }
    }
  }, [logoImage]);

  // Function to generate the AI logo via API call.
  const GenerateAILogo = async () => {
    if (modelType !== "Free" && userDetail && userDetail.credits <= 0) {
      console.log("Not Enough Credits");
      toast.error("Not enough credits!");
      return;
    }

    setLoading(true);

    const PROMPT = Prompt.LOGO_PROMPT
      .replace("{logoTitle}", formData && formData.title)
      .replace("{logoDesc}", formData && formData.desc)
      .replace("{logoColor}", formData && formData.palette)
      .replace("{logoIdea}", formData && formData.idea)
      .replace(
        "{logoDesign}",
        formData && formData.design && formData.design.title
      )
      .replace(
        "{logoPrompt}",
        formData && formData.design && formData.design.prompt
      );

    console.log("Generated Prompt:", PROMPT);

    try {
      // Generate Logo using AI model and save to Firestore.
      const result = await axios.post("/api/ai-logo-model", {
        prompt: PROMPT,
        uid: userDetail && userDetail.id,
        title: formData && formData.title,
        desc: formData && formData.desc,
        type: modelType,
        userCredits: userDetail && userDetail.credits,
      });
      console.log("API response:", result.data);
      setLogoImage(result.data && result.data.image);
      console.log("Set logo image:", result.data && result.data.image);
    } catch (error) {
      console.error("Error generating logo:", error);
      toast.error("Failed to generate logo. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Function to handle downloading the generated logo.
  const onDownload = () => {
    if (!logoImage) return;
    const link = document.createElement("a");
    link.href = logoImage;
    link.download = `generated-logo.${imageFormat}`;
    link.click();
  };

  return (
    <main className="mt-16 flex flex-col items-center justify-center">
      {/* Main Page Header */}
      <header className="w-full text-center">
        <h1 className="text-4xl font-bold text-primary">
          Generate Your AI Logo
        </h1>
      </header>

      {/* Loading Section */}
      {loading && (
        <section className="flex flex-col items-center mt-6">
          <h2 className="text-2xl text-gray-500 mb-2">
            {Lookup.LoadingWaitTitle}
          </h2>
          <p className="text-xl text-gray-500">{Lookup.LoadingWaitDesc}</p>
          <LoaderIcon className="animate-spin" />
          <Image
            src="/loading.gif"
            alt="Loading animation"
            width={200}
            height={200}
            className="mt-6"
          />
          <h2 className="mt-2 font-medium text-2xl text-gray-500">
            Do Not Refresh!
          </h2>
        </section>
      )}

      {/* Generated Logo Section */}
      {logoImage && (
        <article className="mt-8 w-full max-w-xl text-center">
          <header>
            <h2 className="text-3xl font-semibold mb-4">
              Your AI Generated Logo
            </h2>
          </header>
          <figure className="mb-4">
            <Image
              src={logoImage}
              alt="AI Generated logo"
              width={300}
              height={300}
              className="rounded-xl"
            />
          </figure>
          <section className="mt-4">
            <label htmlFor="format" className="block text-lg mb-2">
              Select image format:
            </label>
            <select
              id="format"
              value={imageFormat}
              onChange={(e) => setImageFormat(e.target.value)}
              className="p-2 border rounded-lg"
            >
              <option value="png">PNG</option>
              <option value="jpg">JPG</option>
              <option value="svg">SVG</option>
              <option value="webp">WEBP</option>
            </select>
          </section>
          <section className="mt-4 flex flex-col gap-4 items-center">
            <Button onClick={onDownload} className="flex items-center gap-2">
              <DownloadIcon /> Download
            </Button>
            <Link href="/dashboard">
              <Button variant="outline">
                <LayoutDashboard /> Dashboard
              </Button>
            </Link>
          </section>
        </article>
      )}
    </main>
  );
}