// /app/api/fetch-user-logos/route.js or /pages/api/fetch-user-logos.js (based on Next.js version)
import sharp from "sharp";
import { NextResponse } from "next/server";

export async function POST(req) {
  const { imageUrl, format } = await req.json();
  const imageBuffer = Buffer.from(imageUrl.split(",")[1], "base64");

  try {
    let convertedImage;
    switch (format) {
      case "jpg":
        convertedImage = await sharp(imageBuffer).jpeg().toBuffer();
        break;
      case "png":
        convertedImage = await sharp(imageBuffer).png().toBuffer();
        break;
      case "svg":
        convertedImage = await sharp(imageBuffer).toFormat("svg").toBuffer();
        break;
      case "webp":
        convertedImage = await sharp(imageBuffer).webp().toBuffer();
        break;
      default:
        return NextResponse.json({ error: "Unsupported format" });
    }

    const base64Image = convertedImage.toString("base64");
    return NextResponse.json({ image: `data:image/${format};base64,${base64Image}` });
  } catch (error) {
    console.error("Error during image conversion:", error);
    return NextResponse.json({ error: "Error during image conversion" });
  }
}

