"use client";

import React, { useState } from "react";
import { cn } from "../../lib/utils";
import { EditorTabs } from "../logo-editor/editor-tabs";
import { IconSelector } from "../logo-editor/icon-selector";
import { useIcon, IconData } from "../logo-editor/icon-context";
import { Button } from "../ui/button";
import { Upload } from "lucide-react";

/* ------------------------------------------------------------------
   SIDEBAR WRAPPER COMPONENTS
------------------------------------------------------------------ */
interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  children?: React.ReactNode;
}

/**
 * General "Sidebar" wrapper
 */
export function Sidebar({ className, children, ...props }: SidebarProps) {
  return (
    <div className={cn("pb-12 h-full overflow-y-auto", className)} {...props}>
      <div className="space-y-4 py-4">{children}</div>
    </div>
  );
}

/**
 * Left sidebar (for EditorTabs, etc.)
 */
export function SidebarLeft({ className, ...props }: SidebarProps) {
  return (
    <div className="fixed left-0 top-14 z-30 h-[calc(100vh-3.5rem)] w-64 border-r bg-background">
      <Sidebar className={cn("px-4", className)} {...props}>
        <EditorTabs />
      </Sidebar>
    </div>
  );
}

/* ------------------------------------------------------------------
   RIGHT SIDEBAR WITH ICON SELECTOR + UPLOAD
------------------------------------------------------------------ */
export function SidebarRight({ className, ...props }: Omit<SidebarProps, "children">) {
  // 1) Grab needed state from icon context
  //    Here, we store selectedIcon as IconData | null
  const { selectedIcon, setSelectedIcon, icons, setIcons } = useIcon();

  // 2) Called when new images are uploaded
  async function handleUploadSuccess(newUrls: string[]) {
    if (!setIcons || !icons) {
      console.warn("No setIcons or icons in context. Please extend your IconContext.");
      return;
    }

    // Build new IconData objects for each uploaded URL
    const newlyAdded: IconData[] = newUrls.map((url) => ({
      name: url,        // or some short name
      isUploaded: true, // optional flag for styling
      url              // actual file location
    }));

    // Merge them into the existing icons array
    setIcons([...icons, ...newlyAdded]);
  }

  return (
    <div className="fixed right-0 top-14 z-30 h-[calc(100vh-3.5rem)] w-72 border-l bg-background">
      <Sidebar className={cn("px-0", className)} {...props}>
        {/* Upload Images Button */}
        <UploadImagesButton onUploadSuccess={handleUploadSuccess} />

        {/* IconSelector: pass the entire IconData object to onSelectIcon */}
        <IconSelector
          selectedIcon={selectedIcon}
          onSelectIcon={(icon: IconData) => {
            // e.g. store the entire object
            setSelectedIcon(icon);
          }}
        />
      </Sidebar>
    </div>
  );
}

/* ------------------------------------------------------------------
   UPLOAD BUTTON: ALLOWS MULTIPLE IMAGE UPLOADS, STORES THEIR URLs
------------------------------------------------------------------ */
interface UploadImagesButtonProps {
  onUploadSuccess?: (urls: string[]) => void;
}

function UploadImagesButton({ onUploadSuccess }: UploadImagesButtonProps) {
  const [uploading, setUploading] = useState(false);

  async function handleFilesSelected(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    try {
      const formData = new FormData();
      // If you allow multiple file selection, append each file
      for (const file of files) {
        formData.append("file", file);
      }

      const res = await fetch("/api/upload-image", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        console.error("Upload failed:", await res.text());
        return;
      }

      const data = await res.json();
      console.log("Upload success:", data);

      // If server returns { urls: ["/uploads/img1.png", ...] }
      if (data.urls && Array.isArray(data.urls)) {
        onUploadSuccess?.(data.urls);
      }
      // If server returns { url: "/uploads/single.png" }
      else if (data.url) {
        onUploadSuccess?.([data.url]);
      }
    } catch (err) {
      console.error("Error uploading:", err);
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="p-4">
      <label className="relative cursor-pointer">
        <Button variant="outline" className="gap-2 pointer-events-none" disabled={uploading}>
          <Upload size={16} />
          {uploading ? "Uploading..." : "Upload Image"}
        </Button>
        <input
          type="file"
          accept="image/*"
          multiple
          className="absolute inset-0 opacity-0 cursor-pointer"
          onChange={handleFilesSelected}
          disabled={uploading}
        />
      </label>
    </div>
  );
}