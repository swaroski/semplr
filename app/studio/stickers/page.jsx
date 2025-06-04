"use client";

import React, { useContext, useState, Suspense } from "react";
import { UserDetailContext } from "../../_context/UserDetailContext";
import Image from "next/image";
import { Button } from "../../../components/ui/button";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import { Cover } from "../../../components/ui/cover";

function ToolsInner() {
  const { userDetail, setUserDetail } = useContext(UserDetailContext);
  const [selectedImage, setSelectedImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [prompt, setPrompt] = useState("ghibli");

  const router = useRouter();
  const searchParams = useSearchParams();
  const modelType = searchParams?.get("type") || "Free";

  const supabase = createClientComponentClient();

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
    }
  };

  const generateSticker = async () => {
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
        if (!base64) throw new Error("Failed to encode image.");

        const res = await fetch("/api/generate-ghibli-image", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            base64,
            uid: userDetail.uid,
            prompt,
          }),
        });

        const data = await res.json();
        if (!res.ok || !data?.url) {
          toast.error("Generation failed.");
          return;
        }

        // Save to Supabase
        const { error } = await supabase.from("stickers").insert({
          user_id: userDetail.uid,
          image: data.url,
          title: `${prompt}-Style Sticker`,
          desc: `Transformed with prompt: ${prompt}`,
          created_at: new Date().toISOString(),
        });

        if (error) {
          console.error("Supabase insert error:", error.message);
          toast.error("Failed to save sticker.");
          return;
        }

        setUserDetail((prev) => ({
          ...prev,
          credits: Math.max((prev?.credits ?? 0) - 1, 0),
        }));

        toast.success("Sticker generated!");
        router.push("/dashboard");
      } catch (err) {
        console.error("Generation error:", err);
        toast.error("Something went wrong.");
      } finally {
        setLoading(false);
      }
    };
  };

  return (
    <main className="flex flex-col items-center mt-24 gap-10 pb-32 px-4">
      <header className="text-center max-w-2xl">
        <h1 className="text-4xl font-bold text-primary">
          Turn Any Photo into a <Cover>Sticker</Cover>
        </h1>
        <p className="mt-4 text-lg text-gray-500">
          Upload a face image, customize the prompt, and let AI work its magic.
        </p>
      </header>

      {loading && (
        <section className="flex flex-col items-center justify-center mt-4">
          <p className="text-lg text-gray-600 mb-2">Generating your sticker...</p>
          <Image
            src="/loading.gif"
            alt="Loading"
            width={120}
            height={120}
            unoptimized
            className="animate-pulse"
          />
        </section>
      )}

      {/* Prompt Input */}
      <div className="w-full max-w-xl text-center">
        <input
          type="text"
          placeholder="Enter style prompt (e.g. ghibli, pixar, sketch)"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="p-3 border border-gray-300 rounded-md w-full shadow-md text-center"
        />
      </div>

      {/* Upload Section */}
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
                onLoad={() => URL.revokeObjectURL(URL.createObjectURL(selectedImage))}
              />
            ) : (
              <p className="text-gray-600">Click to upload a face image</p>
            )}
          </div>
        </label>

        <Button
          className="mt-6 px-8 py-4 text-lg"
          onClick={generateSticker}
          disabled={!selectedImage || loading}
        >
          {loading ? "Generating..." : "Generate Sticker"}
        </Button>
      </section>
    </main>
  );
}

export default function Tools() {
  return (
    <Suspense fallback={<div className="text-center mt-16">Loading...</div>}>
      <ToolsInner />
    </Suspense>
  );
}
