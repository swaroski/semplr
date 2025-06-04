"use client";

import { useState, useEffect } from "react";
import { supabase } from "../../../../lib/supabaseClient";
import { ArrowDownTrayIcon } from "@heroicons/react/24/outline";
import axios from "axios";
import { toast } from "sonner";

export default function ImageGallery({ userId, searchQuery, filter }) {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [downloadLoading, setDownloadLoading] = useState({});

  useEffect(() => {
    if (userId) {
      fetchImages();
    }
  }, [userId, filter, searchQuery]);

  const fetchImages = async () => {
    try {
      setLoading(true);

      // Determine which collections to query based on filter
      let collections = [];
      switch (filter) {
        case "logos":
          collections = ["logos"];
          break;
        case "stickers":
          collections = ["stickers"];
          break;
        case "portraits":
          collections = ["portraits"];
          break;
        default:
          collections = ["logos", "stickers", "portraits"];
      }

      let allImages = [];

      // Fetch images for each collection
      for (const table of collections) {
        const { data, error } = await supabase
          .from(table)
          .select("*")
          .eq("user_id", userId)
          .order("created_at", { ascending: false });

        if (error) {
          console.error(`Error fetching ${table}:`, error);
          toast.error("Failed to fetch images");
          continue;
        }

        const mappedData = (data || []).map((img) => ({
          ...img,
          type: table,
        }));

        allImages = [...allImages, ...mappedData];
      }

      // Apply search filter
      const filteredImages = searchQuery
        ? allImages.filter(
            (img) =>
              img.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
              img.desc?.toLowerCase().includes(searchQuery.toLowerCase())
          )
        : allImages;

      setImages(filteredImages);
    } catch (error) {
      console.error("Error fetching images:", error);
      toast.error("Failed to fetch images");
    } finally {
      setLoading(false);
    }
  };

  const downloadImage = async (image, format) => {
    try {
      setDownloadLoading((prev) => ({ ...prev, [image.id]: true }));
      let imageUrl = image.image;

      // If it's a base64 image
      if (imageUrl.startsWith("data:")) {
        const response = await fetch(imageUrl);
        const blob = await response.blob();
        imageUrl = URL.createObjectURL(blob);
      }

      // For SVG format, check if it's available
      if (format === "svg" && !imageUrl.endsWith(".svg")) {
        toast.error("SVG format is not available for this image");
        return;
      }

      const response = await axios.get(imageUrl, {
        responseType: "blob",
      });

      const blob = new Blob([response.data], { type: `image/${format}` });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${image.title || "image"}-${Date.now()}.${format}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      toast.success(`Image downloaded as ${format.toUpperCase()}`);
    } catch (error) {
      console.error("Download error:", error);
      toast.error("Failed to download image");
    } finally {
      setDownloadLoading((prev) => ({ ...prev, [image.id]: false }));
    }
  };

  if (loading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {[...Array(8)].map((_, index) => (
          <div
            key={index}
            className="aspect-square bg-gray-100 rounded-lg animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (images.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">
          {searchQuery
            ? "No images found matching your search."
            : filter === "all"
            ? "No images found. Start generating some amazing content!"
            : `No ${filter} found. Try generating some ${filter}!`}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {images.map((image) => (
        <div
          key={image.id}
          className="group relative bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-200"
        >
          <div className="aspect-square relative">
            <img
              src={image.image}
              alt={image.title || "Generated image"}
              className="object-cover w-full h-full"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "/placeholder-image.png";
              }}
            />

            {/* Download Options Overlay */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <div className="space-y-2">
                {["png", "jpg", "svg"].map((format) => (
                  <button
                    key={format}
                    onClick={() => downloadImage(image, format)}
                    disabled={downloadLoading[image.id]}
                    className={`flex items-center space-x-2 px-4 py-2 ${
                      downloadLoading[image.id]
                        ? "bg-gray-200 cursor-not-allowed"
                        : "bg-white/90 hover:bg-white"
                    } rounded-lg text-sm font-medium text-gray-800 transition-colors`}
                  >
                    {downloadLoading[image.id] ? (
                      <div className="h-4 w-4 border-2 border-gray-400 border-t-gray-800 rounded-full animate-spin" />
                    ) : (
                      <ArrowDownTrayIcon className="h-4 w-4" />
                    )}
                    <span>Download {format.toUpperCase()}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="p-4">
            <h3 className="font-medium text-gray-800 truncate">
              {image.title || "Untitled"}
            </h3>
            <p className="text-sm text-gray-500 mt-1 truncate">
              {image.desc || "No description"}
            </p>
            <div className="flex items-center justify-between mt-2">
              <span className="text-xs text-gray-400">
                {new Date(image.created_at).toLocaleDateString()}
              </span>
              <span className="text-xs font-medium text-primary capitalize">
                {image.type.slice(0, -1)}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
