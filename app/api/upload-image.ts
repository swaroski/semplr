/*
// pages/api/upload-image.ts
import { NextApiRequest, NextApiResponse } from 'next';
import formidable, { Fields, Files } from 'formidable';
import fs from 'fs/promises';
import path from 'path';

export const config = {
  api: {
    bodyParser: false,
  },
};

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  return new Promise(async (resolve, reject) => {
    try {
      const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
      await fs.mkdir(uploadsDir, { recursive: true });

      const form = formidable({
        multiples: false,
        uploadDir: uploadsDir,
        filename: (originalName, originalExt, part) => {
          const timestamp = Date.now();
          return `${timestamp}-${part.originalFilename}`;
        },
      });

      form.parse(req, (err: any, fields: Fields, files: Files) => {
        if (err) {
          console.error('Form parse error:', err);
          res.status(400).json({ error: 'Error parsing the file' });
          return resolve(null); 
        }

        const uploadedFile = files.file;
        if (!uploadedFile) {
          res.status(400).json({ error: 'No file uploaded' });
          return resolve(null);
        }

        // All good:
        res.status(200).json({
          success: true,
          fields,
          file: uploadedFile,
        });
        return resolve(null);
      });
    } catch (error) {
      console.error('Unexpected error:', error);
      res.status(500).json({ error: 'Internal server error' });
      return resolve(null);
    }
  });
}

*/ 



// app/api/upload-image/route.ts

import { NextRequest, NextResponse } from "next/server";
import { Readable } from "stream";
import { IncomingMessage } from "http";
import formidable, { Files, File, Fields } from "formidable";
import path from "path";
import fs from "fs/promises";

export const runtime = "nodejs"; // Ensures we have a Node environment (not Edge).
export const config = {
  api: { bodyParser: false },
};

// Helper: read the entire NextRequest body into a Buffer
async function readRequestBody(req: NextRequest) {
  const arrayBuffer = await req.arrayBuffer();
  return Buffer.from(arrayBuffer);
}

export async function POST(req: NextRequest) {
  try {
    // 1) Ensure /public/uploads exists
    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(uploadsDir, { recursive: true });

    // 2) Convert NextRequest to a Node-like stream
    const bodyBuffer = await readRequestBody(req);
    const stream = Readable.from(bodyBuffer);

    // 3) "Fake" an IncomingMessage for formidable
    const requestLike = Object.assign(stream, {
      headers: Object.fromEntries(req.headers),
      method: req.method,
      url: req.url,
    });

    // 4) Setup formidable with multiples: true
    const form = formidable({
      multiples: true,              // <--- allow multi or single
      maxFileSize: 1024 * 1024 * 25, // 25 MB
      uploadDir: uploadsDir,
      filename: (_name, _ext, part) => {
        const timestamp = Date.now();
        return `${timestamp}-${part.originalFilename}`;
      },
    });

    // 5) Parse the stream
    const [fields, files] = await new Promise<[Fields, Files]>((resolve, reject) => {
      form.parse(requestLike as unknown as IncomingMessage, (err, fields, files) => {
        if (err) return reject(err);
        resolve([fields, files]);
      });
    });

    // 6) Now handle files.file. Could be undefined, single File, or File[]
    const uploaded = files.file;
    if (!uploaded) {
      // No file field at all
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    } else if (Array.isArray(uploaded)) {
      // Multiple files. For demonstration, we'll just handle the first
      const firstFile: File = uploaded[0];
      const filename = path.basename(firstFile.filepath);
      const fileUrl = `/uploads/${filename}`;

      return NextResponse.json({
        success: true,
        count: uploaded.length,  // how many were uploaded
        urlOfFirstFile: fileUrl,
        fields,
      });
    } else {
      // Single file scenario
      const singleFile: File = uploaded;
      const filename = path.basename(singleFile.filepath);
      const fileUrl = `/uploads/${filename}`;

      return NextResponse.json({
        success: true,
        url: fileUrl,
        fields,
      });
    }
  } catch (err) {
    console.error("Upload error:", err);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
