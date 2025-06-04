// app/api/upload-image/route.ts

import { NextRequest, NextResponse } from "next/server";
import { Readable } from "stream";
import { IncomingMessage } from "http";
import formidable, { Fields, Files, File } from "formidable";
import fs from "fs/promises";
import path from "path";

/**
 * 1) Force the Node.js runtime, because formidable needs Node APIs (req.on, etc.).
 */
export const runtime = "nodejs";

/**
 * 2) Disable the Next.js body parser (optional in the App Router, but safe to include).
 */
export const config = {
  api: {
    bodyParser: false,
  },
};

/**
 * Helper: read the entire NextRequest body into a Buffer
 */
async function readRequestBodyAsBuffer(req: NextRequest): Promise<Buffer> {
  const arrayBuffer = await req.arrayBuffer();
  return Buffer.from(arrayBuffer);
}

/**
 * 3) The main POST handler for /api/upload-image
 */
export async function POST(req: NextRequest) {
  try {
    // 1) Ensure /public/uploads exists
    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(uploadsDir, { recursive: true });

    // 2) Read request body into a Buffer, then convert to a stream
    const bodyBuffer = await readRequestBodyAsBuffer(req);
    const stream = Readable.from(bodyBuffer);

    // 3) Make a Node-like IncomingMessage for formidable
    const requestLike = Object.assign(stream, {
      headers: Object.fromEntries(req.headers),
      method: req.method,
      url: req.url,
    });

    // 4) Set up formidable (allow multiple files)
    const form = formidable({
      multiples: true,             // Can handle single OR multiple files
      maxFileSize: 50 * 1024 * 1024, // 50 MB
      uploadDir: uploadsDir,
      filename: (_name, _ext, part) => {
        // Example: "1674921000000-myfile.png"
        const timestamp = Date.now();
        return `${timestamp}-${part.originalFilename}`;
      },
    });

    // 5) Parse the request (fake IncomingMessage) with formidable
    const [fields, files] = await new Promise<[Fields, Files]>((resolve, reject) => {
      form.parse(
        requestLike as unknown as IncomingMessage,
        (err, fields, files) => {
          if (err) return reject(err);
          resolve([fields, files]);
        }
      );
    });

    // "files.file" can be File or File[] depending on user input
    const uploaded = files.file;
    if (!uploaded) {
      return NextResponse.json({ error: "No file(s) uploaded" }, { status: 400 });
    }

    // We'll return an array of file URLs, whether single or multiple
    let fileUrls: string[] = [];

    if (Array.isArray(uploaded)) {
      // If multiple files were uploaded
      fileUrls = uploaded.map((f: File) => {
        const fileName = path.basename(f.filepath);
        return `/uploads/${fileName}`;
      });
    } else {
      // Single file
      const fileName = path.basename((uploaded as File).filepath);
      fileUrls = [`/uploads/${fileName}`];
    }

    return NextResponse.json({
      success: true,
      fields,
      files,
      urls: fileUrls, // The client can display each uploaded file from here
    });
  } catch (error) {
    console.error("File upload error:", error);
    return NextResponse.json({ error: "Failed to upload file" }, { status: 500 });
  }
}
