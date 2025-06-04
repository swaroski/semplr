"use client";

import React, { useState } from "react";

export default function LogoForm({ planType }) {
  const [prompt, setPrompt] = useState("");
  const [description, setDescription] = useState("");
  const [colorPattern, setColorPattern] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!prompt) return;

    setLoading(true);
    try {
      // Example POST to your AI-design-ideas endpoint (or /api/generate-logo)
      const res = await fetch("/api/ai-design-ideas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt,
          description,
          colorPattern,
          planType,
        }),
      });
      const data = await res.json();
      console.log("Got response:", data);
      // → Once you have an ID or image URL, you can do:
      // router.push(`/generate-logo/result?imageId=${data.id}`);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto my-12 p-6 bg-white rounded-lg shadow">
      <h2 className="text-2xl font-semibold mb-4">
        Step 2: Describe your logo (Plan: {planType})
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium">Prompt</label>
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g. Modern fintech logo, turquoise & white..."
            className="w-full border px-3 py-2 rounded"
            required
          />
        </div>
        <div>
          <label className="block mb-1 font-medium">Description / Idea</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g. I want a circular shape with a lightning bolt..."
            className="w-full border px-3 py-2 rounded"
            rows={3}
          />
        </div>
        <div>
          <label className="block mb-1 font-medium">Color Palette</label>
          <input
            type="text"
            value={colorPattern}
            onChange={(e) => setColorPattern(e.target.value)}
            placeholder="e.g. #00E5FF, #263238, white"
            className="w-full border px-3 py-2 rounded"
          />
        </div>
        <div className="text-center mt-6">
          <button
            type="submit"
            disabled={loading}
            className="bg-primary text-white px-6 py-3 rounded-full font-semibold disabled:opacity-50"
          >
            {loading ? "Generating…" : "Generate Final Logo"}
          </button>
        </div>
      </form>
    </div>
  );
}
