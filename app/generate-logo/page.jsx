

// File: app/generate-logo/page.jsx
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

  // 1) State hooks for logoFormData, loading, logoImage, imageFormat:
  const [formData, setFormData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [logoImage, setLogoImage] = useState(null);
  const [imageFormat, setImageFormat] = useState("png");

  // 2) Only generate after clicking the button:
  const [hasClickedGenerate, setHasClickedGenerate] = useState(false);

  // 3) Grab “type” from query string:
  const searchParams = useSearchParams();
  const modelType = searchParams.get("type");

  // ────────────────────────────────────────────────────────────────────────────
  // On mount & whenever userDetail changes, pull “logoFormData” from localStorage
  // ────────────────────────────────────────────────────────────────────────────
  useEffect(() => {
    console.log(
      "👋 [CLIENT] userDetail in GenerateLogoClient:",
      userDetail
    );

    if (typeof window !== "undefined") {
      // ► CHANGE HERE: read from "logoFormData"
      const storedRaw = localStorage.getItem("logoFormData");
      console.log("📥 [CLIENT] Retrieved logoFormData raw:", storedRaw);

      if (storedRaw) {
        try {
          const parsed = JSON.parse(storedRaw);
          setFormData(parsed);
          console.log("⚙️ [CLIENT] Parsed formData:", parsed);
        } catch (err) {
          console.error(
            "❌ [CLIENT] Could not parse logoFormData:",
            err
          );
        }
      } else {
        console.log("⚙️ [CLIENT] No logoFormData in localStorage");
      }
    }
  }, [userDetail]);

  // ────────────────────────────────────────────────────────────────────────────
  // Function: call your API route to generate a logo
  // ────────────────────────────────────────────────────────────────────────────
  const GenerateAILogo = async () => {
  // 1) Block if user has no credits left
  if (userDetail?.credits <= 0) {
    console.warn("⚠️ [CLIENT] Not Enough Credits");
    toast.error("You’ve run out of credits! Upgrade to continue.");
    // Optional redirect after delay
    // setTimeout(() => router.push("/pricing"), 2000);
    return;
  }

  // 2) Check for required form data
  if (!formData?.title) {
    toast.error("Missing logo title. Please complete the form first.");
    return;
  }

  setLoading(true);

  // 3) Construct prompt
  const PROMPT = Prompt.LOGO_PROMPT
    .replace("{logoTitle}", formData.title)
    .replace("{logoDesc}", formData.desc || "")
    .replace("{logoColor}", formData.palette || "")
    .replace("{logoIdea}", formData.idea || "")
    .replace("{logoDesign}", formData.design?.title || "")
    .replace("{logoPrompt}", formData.design?.prompt || "");

  console.log("⚙️ [CLIENT] Generated Prompt:", PROMPT);

  try {
    const resp = await axios.post("/api/ai-logo-model", {
      prompt:      PROMPT,
      uid:         userDetail?.id || "",
      title:       formData.title,
      desc:        formData.desc || "",
      type:        modelType,
      userCredits: userDetail?.credits || 0,
    });

    console.log("✅ [CLIENT] API response:", resp.data);
    setLogoImage(resp.data.image);

    // 4) Deduct one credit in UI
    if (modelType !== "Free") {
      setUserDetail((prev) => ({
        ...prev,
        credits: Number(prev.credits) - 1,
      }));

      // Optional warning if credits are running low
      if (userDetail.credits <= 3) {
        toast.warning(`You only have ${userDetail.credits - 1} credits left. Upgrade soon.`);
      }
    }
  } catch (err) {
    console.error("❌ [CLIENT] Error generating logo:", err);
    toast.error("Failed to generate logo. Please try again.");
  } finally {
    setLoading(false);
  }
};


  // ────────────────────────────────────────────────────────────────────────────
  // Called when user clicks “Generate Logo” button
  // ────────────────────────────────────────────────────────────────────────────
  const onGenerateClick = () => {
    console.log("⚙️ [CLIENT] User clicked Generate Logo button");
    setHasClickedGenerate(true);
    GenerateAILogo();
  };

  // ────────────────────────────────────────────────────────────────────────────
  // Download helper: draw base64→canvas→convert to chosen format→download
  // ────────────────────────────────────────────────────────────────────────────
  const onDownload = () => {
    if (!logoImage) {
      toast.error("No image to download.");
      return;
    }

    const img = new Image();
    img.src = logoImage;
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width  = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);

      let targetMime = "image/png";
      let ext = "png";

      if (imageFormat === "jpg" || imageFormat === "jpeg") {
        targetMime = "image/jpeg";
        ext = "jpg";
      } else if (imageFormat === "webp") {
        targetMime = "image/webp";
        ext = "webp";
      } else if (imageFormat === "svg") {
        // True SVG export is tricky; we’ll just fallback to PNG for now
        targetMime = "image/png";
        ext = "png";
      }

      const dataUrl = canvas.toDataURL(targetMime, 0.8);
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = `generated-logo.${ext}`;
      link.click();
    };

    img.onerror = () => {
      console.error("❌ [CLIENT] Failed to load logo for download");
      toast.error("Could not download image.");
    };
  };

  // ────────────────────────────────────────────────────────────────────────────
  // 6) Render UI
  // ────────────────────────────────────────────────────────────────────────────
  return (
    <main className="mt-16 flex flex-col items-center justify-center px-4">
      {/* 6A) Page Header */}
      <header className="w-full text-center mb-6">
        <h1 className="text-4xl font-bold text-primary">
          Generate Your AI Logo
        </h1>
      </header>

      {/* 6B) If the user hasn’t clicked “Generate” yet, show the button */}
      {!hasClickedGenerate && (
        <section className="flex flex-col items-center">
          <p className="text-gray-600 mb-4">
            Click below to generate your {modelType || "Free"} logo.
          </p>
          <button
            onClick={onGenerateClick}
            className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-lg transition"
          >
            Generate Logo
          </button>
        </section>
      )}

      {/* 6C) → Loading Section (exactly your original code) */}
      {hasClickedGenerate && loading && (
        <section className="flex flex-col items-center mt-6">
          <h2 className="text-2xl text-gray-500 mb-2">
            {Lookup.LoadingWaitTitle}
          </h2>
          <p className="text-xl text-gray-500">
            {Lookup.LoadingWaitDesc}
          </p>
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

      {/* 6D) Once logoImage exists, show it + format selector + Download & Dashboard */}
      {hasClickedGenerate && !loading && logoImage && (
        <article className="mt-8 w-full max-w-xl text-center">
          <header>
            <h2 className="text-3xl font-semibold mb-4">
              Your AI Generated Logo
            </h2>
          </header>

          <figure className="mb-4">
            <Image
              src={logoImage}
              alt="AI Generated Logo"
              width={300}
              height={300}
              className="rounded-xl"
            />
          </figure>

          {/* Format selector */}
          <section className="mt-4">
            <label
              htmlFor="format"
              className="block text-lg mb-2"
            >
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

          {/* Download & Dashboard buttons */}
          <section className="mt-4 flex flex-col gap-4 items-center">
            <Button onClick={onDownload} className="flex items-center gap-2">
              <DownloadIcon /> Download
            </Button>
            <Link href="/dashboard">
              <Button
                variant="outline"
                className="flex items-center gap-2"
              >
                <LayoutDashboard /> Dashboard
              </Button>
            </Link>
          </section>
        </article>
      )}

      {/* 6E) If clicked & not loading & no logoImage (edge case) */}
      {hasClickedGenerate && !loading && !logoImage && (
        <p className="text-red-500 mt-8">
          Something went wrong. Please try again.
        </p>
      )}
    </main>
  );
}
