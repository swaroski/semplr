// components/TestAiLogoCall.jsx
"use client";

import React, { useState } from "react";
import { useUser } from "@clerk/nextjs";

export default function TestAiLogoCall() {
  const { user } = useUser();
  const [result, setResult] = useState(null);

  const testCall = async () => {
    if (!user) {
      console.log("[test] You must be signed in.");
      return;
    }

    const payload = {
      prompt: "Debug prompt",
      uid: user.id,
      title: "Debug Title",
      desc: "Debug Description",
      userCredits: 5,
      type: "free",
      imageFormat: "png",
    };

    console.log("[test] Sending POST to /api/ai-logo-model:", payload);

    try {
      const res = await fetch("/api/ai-logo-model", {
        method: "POST",
        credentials: "include", // ⬅️ MUST include this
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      console.log("[test] Response status:", res.status);
      const data = await res.json();
      console.log("[test] Response JSON:", data);
      setResult(data);
    } catch (err) {
      console.error("[test] Network error:", err);
      setResult({ error: err.message });
    }
  };

  return (
    <div className="p-4 border rounded mb-4">
      <h2 className="font-bold mb-2">Test AI-Logo Call</h2>
      <button
        onClick={testCall}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Run Test
      </button>
      <pre className="mt-4 bg-gray-100 p-2 rounded">
        {JSON.stringify(result, null, 2)}
      </pre>
      {!user && <p className="text-red-500">Please sign in first.</p>}
    </div>
  );
}
