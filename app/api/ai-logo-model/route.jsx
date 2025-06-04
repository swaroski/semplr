

// app/api/ai-logo-model/route.jsx
import { createClient } from "@supabase/supabase-js";
import { AILogoPrompt } from "../../../configs/AiModel";
import Replicate from "replicate";
import sharp from "sharp";
import { NextResponse } from "next/server";

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export const maxDuration = 60;

export async function POST(req) {
  console.log("🛠️ [API] POST /api/ai-logo-model called");

  const { prompt, uid, title, desc, userCredits, type, imageFormat = "png" } =
    await req.json();
  console.log("🛠️ [API] Received body:", { prompt, uid, title, desc, userCredits, type, imageFormat });

  let base64ImageWithMime = "";

  try {
    // 2. Fetch the user row
    const { data: userData, error: userError } = await supabaseAdmin
      .from("users")
      .select("*")
      .eq("id", uid)
      .single();
    console.log("🛠️ [API] Supabase userData:", userData, "userError:", userError);

    if (userError || !userData) {
      console.error("❌ [API] User not found or Supabase error:", userError);
      return NextResponse.json({ error: "User not found." });
    }

    // 3. Check credits
    if (userData.credits <= 0) {
      console.warn("⚠️ [API] No credits left for user:", uid);
      return NextResponse.json({ error: "No credits left." });
    }

    // 4. Build AI prompt
    const AiPromptResult = await AILogoPrompt.sendMessage(prompt);
    const AIPrompt = JSON.parse(AiPromptResult.response.text()).prompt;
    console.log("🛠️ [API] AIPrompt:", AIPrompt);

    // 5. Call Replicate
    const replicate = new Replicate({
      auth: process.env.REPLICATE_API_TOKEN,
    });
    let output;
    try {
      console.log("🛠️ [API] Calling Replicate model...");
      output = await replicate.run(
        "bytedance/hyper-flux-8step:81946b1e09b256c543b35f37333a30d0d02ee2cd8c4f77cd915873a1ca622bad",
        {
          input: {
            prompt: AIPrompt,
            num_outputs: 1,
            aspect_ratio: "1:1",
            output_format: "webp",
            guidance_scale: 5.5,
            output_quality: 80,
            num_inference_steps: 15,
          },
        }
      );
      console.log("✅ [API] Replicate model output URL:", output[0]);
    } catch (err) {
      console.error("❌ [API] Error calling Replicate model:", err);
      return NextResponse.json({ error: "Error calling Replicate model" });
    }

    // 6. Download + convert
    try {
      console.log("🛠️ [API] Fetching generated image from URL...");
      const response = await fetch(output[0]);
      const arrayBuffer = await response.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      let convertedBuffer;
      if (imageFormat === "jpg" || imageFormat === "jpeg") {
        console.log("🛠️ [API] Converting to JPEG");
        convertedBuffer = await sharp(buffer)
          .resize({ width: 700 })
          .jpeg({ quality: 80 })
          .toBuffer();
      } else if (imageFormat === "png") {
        console.log("🛠️ [API] Converting to PNG");
        convertedBuffer = await sharp(buffer)
          .resize({ width: 700 })
          .png({ quality: 80 })
          .toBuffer();
      } else if (imageFormat === "svg") {
        console.log("🛠️ [API] Converting to SVG");
        convertedBuffer = await sharp(buffer)
          .resize({ width: 700 })
          .toFormat("svg")
          .toBuffer();
      } else {
        console.log("🛠️ [API] Converting to default PNG");
        convertedBuffer = await sharp(buffer)
          .resize({ width: 700 })
          .png({ quality: 80 })
          .toBuffer();
      }

      base64ImageWithMime = `data:image/${imageFormat};base64,${convertedBuffer.toString(
        "base64"
      )}`;
      console.log("✅ [API] Successfully converted image to base64");
    } catch (err) {
      console.error("❌ [API] Error converting image:", err);
      return NextResponse.json({ error: "Error converting image" });
    }

    // 7. Deduct 1 credit
    console.log("🛠️ [API] Deducting 1 credit...");
    const { error: creditUpdateError } = await supabaseAdmin
      .from("users")
      .update({ credits: userData.credits - 1 })
      .eq("id", uid);
    if (creditUpdateError) {
      console.error("❌ [API] Error updating user credits:", creditUpdateError);
      return NextResponse.json({ error: "Error updating user credits" });
    }
    console.log("✅ [API] Credits updated successfully for user:", uid);

    // 8. Insert the new logo row
    console.log("🛠️ [API] Inserting new logo into Supabase...");
    const { error: insertLogoError } = await supabaseAdmin
      .from("logos")
      .insert([
        {
          uid,
          image: base64ImageWithMime,
          title,
          desc,
          created_at: new Date().toISOString(),
        },
      ]);
    if (insertLogoError) {
      console.error("❌ [API] Error saving to Supabase:", insertLogoError);
      return NextResponse.json({ error: "Error saving to Supabase" });
    }
    console.log("✅ [API] Logo saved successfully for UID:", uid);

    return NextResponse.json({ image: base64ImageWithMime });
  } catch (error) {
    console.error("❌ [API] Unexpected error in POST:", error);
    return NextResponse.json({ error: error.message });
  }
}





