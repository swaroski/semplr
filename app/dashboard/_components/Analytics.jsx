"use client";

import React, { useEffect, useState, useContext, useMemo } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import { Bar, Doughnut } from "react-chartjs-2";
import { supabase } from "../../../lib/supabaseClient";
import { UserDetailContext } from "../../_context/UserDetailContext";
import { toast } from "sonner";
import Sidebar from "./Sidebar";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

export default function Analytics() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const { userDetail } = useContext(UserDetailContext);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchImages = async () => {
      if (!userDetail?.id) return;

      try {
        setLoading(true);
        const collections = ["logos", "stickers", "portraits"];
        const allImages = [];

        for (const table of collections) {
          const { data, error } = await supabase
            .from(table)
            .select("*")
            .eq("uid", userDetail.id)
            .order("created_at", { ascending: false });

          if (error) {
            console.error(`Error fetching ${table}:`, error);
            continue;
          }

          const imagesWithType = data.map((img) => ({
            ...img,
            type: table,
          }));
          allImages.push(...imagesWithType);
        }

        console.log("Fetched images:", allImages);
        setImages(allImages);
      } catch (error) {
        console.error("Error fetching images:", error);
        toast.error("Failed to fetch analytics data.");
      } finally {
        setLoading(false);
      }
    };

    fetchImages();
  }, [userDetail?.id]);

  const stats = useMemo(() => {
    const completed = images.filter((img) => img.status === "completed");
    const failed = images.filter((img) => img.status === "failed");
    const pending = images.filter((img) => img.status === "pending");

    const logos = completed.filter((img) => img.type === "logos");
    const stickers = completed.filter((img) => img.type === "stickers");
    const portraits = completed.filter((img) => img.type === "portraits");

    return {
      totalImages: completed.length,
      logos: logos.length,
      stickers: stickers.length,
      portraits: portraits.length,
      creditsRemaining: userDetail?.credits || 0,
      creditsUsed: completed.length,
      failedGenerations: failed.length,
      pendingGenerations: pending.length,
    };
  }, [images, userDetail]);

  const barChartData = {
    labels: ["Logos", "Stickers", "Portraits"],
    datasets: [
      {
        label: "Completed Images",
        data: [stats.logos, stats.stickers, stats.portraits],
        backgroundColor: [
          "rgba(59, 130, 246, 0.5)",
          "rgba(239, 68, 68, 0.5)",
          "rgba(16, 185, 129, 0.5)",
        ],
        borderColor: ["rgb(59, 130, 246)", "rgb(239, 68, 68)", "rgb(16, 185, 129)"],
        borderWidth: 1,
      },
    ],
  };

  const doughnutData = {
    labels: ["Used Credits", "Remaining Credits"],
    datasets: [
      {
        data: [stats.creditsUsed, stats.creditsRemaining],
        backgroundColor: ["rgba(239, 68, 68, 0.5)", "rgba(16, 185, 129, 0.5)"],
        borderColor: ["rgb(239, 68, 68)", "rgb(16, 185, 129)"],
        borderWidth: 1,
      },
    ],
  };

  const handleExport = () => {
    try {
      const completed = images.filter((img) => img.status === "completed");
      const headers = ["ID", "Type", "Created At", "Status", "Credits"];
      const csvContent = [
        headers.join(","),
        ...completed.map((img) =>
          [img.id, img.type, img.created_at, img.status, 1].join(",")
        ),
      ].join("\n");

      const blob = new Blob([csvContent], { type: "text/csv" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "analytics.csv";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      toast.success("Exported analytics data.");
    } catch (error) {
      console.error("Export failed:", error);
      toast.error("Failed to export analytics data.");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <p className="text-xl text-gray-600 animate-pulse">Loading analytics…</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />

      <div className={`transition-all duration-300 ${isSidebarOpen ? "ml-64" : "ml-20"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-2xl font-semibold text-gray-900 mb-8">Analytics Dashboard</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-gray-500 text-sm font-medium">Total Completed</h3>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.totalImages}</p>
              {stats.pendingGenerations > 0 && (
                <p className="text-sm text-yellow-600 mt-1">{stats.pendingGenerations} pending</p>
              )}
              {stats.failedGenerations > 0 && (
                <p className="text-sm text-red-600 mt-1">{stats.failedGenerations} failed</p>
              )}
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-gray-500 text-sm font-medium">Credits Remaining</h3>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.creditsRemaining}</p>
              <p className="text-sm text-gray-500 mt-1">{stats.creditsUsed} credits used</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-gray-500 text-sm font-medium">Most Generated</h3>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {Math.max(stats.logos, stats.stickers, stats.portraits) === stats.logos
                  ? "Logos"
                  : Math.max(stats.logos, stats.stickers, stats.portraits) === stats.stickers
                  ? "Stickers"
                  : "Portraits"}
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-gray-500 text-sm font-medium">Success Rate</h3>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {((stats.totalImages /
                  Math.max(1, stats.totalImages + stats.failedGenerations)) *
                  100).toFixed(1)}
                %
              </p>
            </div>
          </div>

          <div className="flex justify-end mt-8">
            <button
              onClick={handleExport}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
            >
              Export Data
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-lg font-semibold mb-4">Images by Type</h3>
              <div className="h-[300px]">
                <Bar data={barChartData} options={{ responsive: true }} />
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-lg font-semibold mb-4">Credits Usage</h3>
              <div className="h-[300px]">
                <Doughnut data={doughnutData} options={{ responsive: true }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
