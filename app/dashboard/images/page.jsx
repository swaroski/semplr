"use client";

import React, { useState, useEffect, useContext } from "react";
import { UserDetailContext } from "../../_context/UserDetailContext";
import { supabase } from "../../../lib/supabaseClient";
import Sidebar from "../_components/Sidebar";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../components/ui/tabs";
import { toast } from "sonner";

export default function ImagesPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const { userDetail } = useContext(UserDetailContext);
  const [loading, setLoading] = useState(true);
  const [filteredImages, setFilteredImages] = useState([]);
  const [images, setImages] = useState({
    logos: [],
    portraits: [],
    stickers: [],
  });

  // Fetch images from Supabase
  useEffect(() => {
    const fetchImages = async () => {
      if (!userDetail?.id) {
        setLoading(false);
        return;
      }

      try {
        const tables = ["logos", "portraits", "stickers"];
        const fetchedImages = { logos: [], portraits: [], stickers: [] };

        for (const table of tables) {
          const { data, error } = await supabase
            .from(table)
            .select("*")
            .eq("uid", userDetail.id)
            .order("created_at", { ascending: false });

          if (error) {
            console.error(`Error fetching ${table}:`, error);
            toast.error(`Failed to fetch ${table}`);
          } else {
            fetchedImages[table] = data.map((item) => ({
              id: item.id,
              type: table.slice(0, -1), // remove trailing "s"
              imageUrl: item.image,
              name: item.title || table.slice(0, -1),
              description: item.desc || "",
              createdAt: new Date(item.created_at),
            }));
          }
        }

        setImages(fetchedImages);
      } catch (error) {
        console.error("Error fetching images:", error);
        toast.error("Failed to fetch images");
      } finally {
        setLoading(false);
      }
    };

    fetchImages();
  }, [userDetail]);

  // Filter images when tab or search changes
  useEffect(() => {
    const filterImages = () => {
      let currentImages = [];
      switch (activeTab) {
        case "logos":
          currentImages = images.logos;
          break;
        case "portraits":
          currentImages = images.portraits;
          break;
        case "stickers":
          currentImages = images.stickers;
          break;
        default:
          currentImages = [...images.logos, ...images.portraits, ...images.stickers];
      }

      if (searchQuery) {
        currentImages = currentImages.filter(
          (img) =>
            img.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            img.description?.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }

      setFilteredImages(currentImages);
    };

    filterImages();
  }, [activeTab, searchQuery, images]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />

      <div className={`transition-all duration-300 ${isSidebarOpen ? "ml-64" : "ml-20"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Header with Search */}
          <div className="bg-white rounded-xl shadow-sm p-6 mb-6 border border-gray-100">
            <div className="flex items-center justify-between gap-4">
              <h1 className="text-2xl font-semibold text-gray-800">My Images</h1>
              <div className="flex items-center gap-2">
                <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search images…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            <Tabs defaultValue="all" className="mt-6" onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="all">
                  All ({images.logos.length + images.portraits.length + images.stickers.length})
                </TabsTrigger>
                <TabsTrigger value="logos">Logos ({images.logos.length})</TabsTrigger>
                <TabsTrigger value="portraits">Portraits ({images.portraits.length})</TabsTrigger>
                <TabsTrigger value="stickers">Stickers ({images.stickers.length})</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading your images…</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredImages.map((image) => (
                  <div key={image.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
                    <div className="aspect-square relative">
                      <img
                        src={image.imageUrl}
                        alt={image.name || "Generated image"}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = "/placeholder.png";
                        }}
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-medium text-gray-900 truncate">
                        {image.name || `${image.type} ${image.id}`}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {new Date(image.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {filteredImages.length === 0 && !loading && (
                <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-gray-100">
                  <p className="text-gray-500">
                    {searchQuery
                      ? "No images found matching your search"
                      : "No images found in this category"}
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
