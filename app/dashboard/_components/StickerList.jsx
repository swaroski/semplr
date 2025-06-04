"use client";

import React, { useEffect, useState, useContext } from "react";
import Image from "next/image";
import { toast } from "sonner";
import { supabase } from "../../../lib/supabaseClient";
import { UserDetailContext } from "../../_context/UserDetailContext";
import { Button } from "../../../components/ui/button";

function StickerList() {
  const { userDetail } = useContext(UserDetailContext);
  const [stickers, setStickers] = useState([]);
  const [imageFormat, setImageFormat] = useState("png");
  const [imageErrors, setImageErrors] = useState({});

  useEffect(() => {
    if (!userDetail?.id) return;

    const fetchStickers = async () => {
      try {
        const { data, error } = await supabase
          .from("stickers")
          .select("*")
          .eq("uid", userDetail.id)
          .order("created_at", { ascending: false });

        if (error) {
          console.error("Error fetching stickers:", error);
          toast.error("Could not load stickers.");
          return;
        }

        setStickers(data || []);
      } catch (err) {
        console.error("Error fetching stickers:", err);
        toast.error("Could not load stickers.");
      }
    };

    fetchStickers();
  }, [userDetail?.id]);

  const onDownload = (sticker) => {
    try {
      const link = document.createElement("a");
      link.href = sticker.image;
      link.download = `${sticker.title || "sticker"}.${imageFormat}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      toast.success("Download started!");
    } catch (err) {
      console.error("Download error:", err);
      toast.error("Failed to download sticker.");
    }
  };

  if (!stickers.length) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No stickers found.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Download Format Selector */}
      <div className="flex justify-end items-center gap-4 mb-4">
        <label htmlFor="format" className="font-medium text-gray-600">
          Download Format:
        </label>
        <select
          id="format"
          value={imageFormat}
          onChange={(e) => setImageFormat(e.target.value)}
          className="p-2 border rounded-md"
        >
          <option value="png">PNG</option>
          <option value="jpg">JPG</option>
          <option value="svg">SVG</option>
          <option value="webp">WEBP</option>
        </select>
      </div>

      {/* Stickers Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {stickers.map((sticker) => (
          <div
            key={sticker.id}
            onClick={() => onDownload(sticker)}
            className="rounded-lg border border-gray-200 shadow-sm hover:shadow-lg p-4 flex flex-col items-center text-center cursor-pointer transition-all"
          >
            <div className="relative w-[150px] h-[150px]">
              {imageErrors[sticker.id] ? (
                <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded-lg">
                  <span className="text-sm text-gray-400">Image unavailable</span>
                </div>
              ) : (
                <img
                  src={sticker.image}
                  alt={sticker.title || "Sticker"}
                  className="w-full h-full object-contain rounded-lg"
                  onError={() =>
                    setImageErrors((prev) => ({ ...prev, [sticker.id]: true }))
                  }
                />
              )}
            </div>
            <p className="text-sm font-semibold text-gray-600 mt-2">
              {sticker.title || `Sticker`}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StickerList;
