"use client";

import React, { useContext, useEffect, useState } from "react";
import { UserDetailContext } from "../_context/UserDetailContext";

import { supabase } from "../../lib/supabaseClient";
import Info from "./_components/Info";
import LogoList from "./_components/LogoList";
import StickerList from "./_components/StickerList";
import PortraitList from "./_components/PortraitList";
import Sidebar from "./_components/Sidebar";
import { toast } from "sonner";

function Dashboard() {
  const { userDetail } = useContext(UserDetailContext);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [portraits, setPortraits] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch portraits from Supabase
  useEffect(() => {
    const fetchPortraits = async () => {
      if (!userDetail?.id) {
        setLoading(false);
        return;
      }

      try {
        const { data, error } = await supabase
          .from("portraits")
          .select("*")
          .eq("uid", userDetail.id)
          .order("created_at", { ascending: false });

        if (error) {
          console.error("Error fetching portraits:", error);
          toast.error("Failed to fetch portraits");
        } else {
          setPortraits(data || []);
        }
      } catch (err) {
        console.error("Unexpected error:", err);
        toast.error("An unexpected error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchPortraits();
  }, [userDetail]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar 
        isOpen={isSidebarOpen} 
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
      />

      {/* Main Content */}
      <div className={`transition-all duration-300 ${isSidebarOpen ? "ml-64" : "ml-20"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* User Info Section */}
          <div className="bg-white rounded-xl shadow-sm p-6 mb-12 border border-gray-100">
            <Info />
          </div>

          {/* Main Content */}
          <div className="grid gap-8">
            {/* Logos */}
            <section id="logos" className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
                Your Logos
              </h2>
              <div className="overflow-x-auto">
                <LogoList />
              </div>
            </section>

            {/* Stickers */}
            <section id="stickers" className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
                Your Stickers
              </h2>
              <div className="overflow-x-auto">
                <StickerList />
              </div>
            </section>

            {/* Portraits */}
            <section id="portraits" className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
                Your Portraits
              </h2>
              <div className="overflow-x-auto">
                {loading ? (
                  <div className="flex justify-center items-center py-8">
                    <div className="animate-pulse text-gray-500">Loading portraits...</div>
                  </div>
                ) : (
                  <PortraitList portraits={portraits} />
                )}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
