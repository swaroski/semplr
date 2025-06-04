"use client";

import React, { useContext, useState, Suspense } from "react";
import { UserDetailContext } from "../../_context/UserDetailContext";
import Image from "next/image";
import { Button } from "../../../components/ui/button";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Cover } from "../../../components/ui/cover";
import PortraitList from "../../dashboard/_components/PortraitList";

function PortraitToolsInner() {
  const { userDetail, setUserDetail } = useContext(UserDetailContext);
  const [selectedImage, setSelectedImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [prompt, setPrompt] = useState("Transform this photo into a professional-looking portrait.");
  const router = useRouter();

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) setSelectedImage(file);
  };

  const generatePortrait = async () => {
    if (!userDetail?.uid || !selectedImage) {
      toast.error("Please log in and upload an image.");
      return;
    }

    if ((userDetail.credits ?? 0) <= 0) {
      toast.error("Not enough credits.");
      return;
    }

    setLoading(true);
    const reader = new FileReader();
    reader.readAsDataURL(selectedImage);

    reader.onloadend = async () => {
      try {
        const base64 = reader.result?.toString().split(",")[1];
        if (!base64) throw new Error("Image encoding failed.");

        const res = await fetch("/api/generate-portrait", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ base64, uid: userDetail.uid, prompt }),
        });

        const data = await res.json();
        if (!res.ok || !data?.url) {
          toast.error("Generation failed.");
          return;
        }

        setUserDetail((prev) => ({
          ...prev,
          credits: Math.max((prev?.credits ?? 0) - 1, 0),
        }));

        toast.success("Portrait generated!");
        router.push("/dashboard");
      } catch (err) {
        console.error("Error generating portrait:", err);
        toast.error("Something went wrong.");
      } finally {
        setLoading(false);
      }
    };
  };

  return (
    <main className="flex flex-col items-center mt-24 gap-10 pb-32 px-4">
      {/* Header */}
      <header className="text-center max-w-2xl">
        <h1 className="text-4xl font-bold text-primary">
          Turn Any Photo into a <Cover>Professional Portrait</Cover>
        </h1>
        <p className="mt-4 text-lg text-gray-500">
          Upload a casual face image and transform it into a professional-looking headshot.
        </p>
      </header>

      {/* Loading Spinner */}
      {loading && (
        <section className="flex flex-col items-center justify-center mt-4">
          <p className="text-lg text-gray-600 mb-2">Creating your portrait...</p>
          <Image src="/loading.gif" alt="Loading" width={120} height={120} unoptimized />
        </section>
      )}

      {/* Prompt Input */}
      <div className="w-full max-w-xl text-center">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="p-3 border border-gray-300 rounded-md w-full shadow-md text-center"
        />
      </div>

      {/* Upload Area */}
      <section className="w-full max-w-xl text-center">
        <input
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="hidden"
          id="upload-input"
        />
        <label htmlFor="upload-input">
          <div className="cursor-pointer border-2 border-dashed border-gray-300 rounded-lg p-8 hover:border-gray-500 transition">
            {selectedImage ? (
              <Image
                src={URL.createObjectURL(selectedImage)}
                alt="Uploaded image preview"
                width={400}
                height={300}
                className="mx-auto rounded-md object-contain shadow"
              />
            ) : (
              <p className="text-gray-600">Click to upload a face image</p>
            )}
          </div>
        </label>

        <Button
          className="mt-6 px-8 py-4 text-lg"
          onClick={generatePortrait}
          disabled={!selectedImage || loading}
        >
          {loading ? "Generating..." : "Generate Portrait"}
        </Button>
      </section>

      {/* ✅ Portrait List */}
      <div className="w-full mt-20 max-w-6xl">
        <h2 className="text-2xl font-bold text-center mb-6">🖼️ Your Portraits</h2>
        <PortraitList />
      </div>
    </main>
  );
}

export default function PortraitTools() {
  return (
    <Suspense fallback={<div className="text-center mt-16">Loading...</div>}>
      <PortraitToolsInner />
    </Suspense>
  );
}