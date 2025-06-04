/*
//app/dashboard/_components/Info
"use client";

import React, { useEffect, useState, useContext, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import { useUserDetail } from "../../_context/UserDetailContext";
import { supabase } from "../../../lib/supabaseClient";
import { Button } from "../../../components/ui/button";

const subscriptionIcons = {
  Starter: "/starter-icon.webp",
  Pro: "/pro-icon.webp",
  "Premium Credits": "/premium-icon.webp",
  Free: "/free-icon.webp",
};

const DEFAULT_ICON = "/free-icon.webp";

function DashboardInfo() {
  const { userDetail, setUserDetail } = useUserDetail();
  const [images, setImages] = useState([]);
  const [imageFormat, setImageFormat] = useState("png");
  const [loading, setLoading] = useState(true);

  const planNameMapping = {
    premium_credits_one_time: "Premium Credits",
    starter_one_time: "Starter",
    pro_monthly: "Pro",
  };

  const getUserPlan = () => {
    const raw = userDetail?.subscriptionPlan || "free";
    return planNameMapping[raw] || raw;
  };

  const currentCredits = userDetail?.credits || 0;
  const planIcon = subscriptionIcons[getUserPlan()] || DEFAULT_ICON;

  useEffect(() => {
    if (userDetail?.id) {
      fetchLogos();
    } else {
      setLoading(false);
    }
  }, [userDetail]);

  const fetchLogos = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("logos")
        .select("*")
        .eq("uid", userDetail.id)
        .order("created_at", { ascending: false });
    console.log("Fetched data:", data);
console.log("Error (if any):", error);

      if (error) {
        console.error("Error fetching logos:", error);
        toast.error("Failed to load your logos");
      } else {
        setImages(data || []);
      }
    } catch (err) {
      console.error("Unexpected error:", err);
      toast.error("Failed to load your logos");
    } finally {
      setLoading(false);
    }
  };

  const onDownload = async (image) => {
    try {
      const response = await fetch(image.image);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(new Blob([blob]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `${image.title || "logo"}.${imageFormat}`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      toast.success("Download started!");
    } catch {
      toast.error("Download failed.");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-pulse text-xl text-gray-600">Loading dashboard…</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/ Header /}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8 border border-gray-100">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-semibold text-gray-800">
                Hello, {userDetail?.name || "User"}
              </h1>
              <p className="text-gray-500 mt-1">
                Welcome to your dashboard. Manage your logos and subscription here.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Image
                src={planIcon}
                alt="subscription icon"
                width={48}
                height={48}
                className="rounded-full border border-gray-200 object-contain"
              />
              <div>
                <p className="text-sm text-gray-500">Your Plan</p>
                <p className="text-lg font-medium capitalize text-gray-800">
                  {getUserPlan()}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/ Credits /}
        <div className="bg-white rounded-xl shadow-sm p-6 flex flex-col md:flex-row items-center justify-between mb-8 border border-gray-100">
          <div className="flex items-center gap-3 mb-4 md:mb-0">
            <Image src="/coin.png" alt="Credits" width={24} height={24} />
            <h2 className="text-xl font-medium text-gray-800">
              {currentCredits > 0
                ? `${currentCredits} Credits Left`
                : "No Credits Left"}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/create">
              <Button className="bg-indigo-600 text-white hover:bg-indigo-700 transition-all">
                + Create New Logo
              </Button>
            </Link>
            <Link href="/studio">
              <Button className="bg-teal-600 text-white hover:bg-teal-700 transition-all">
                + Create New Design
              </Button>
            </Link>
            <Link href="/pricing">
              <Button className="bg-green-600 text-white hover:bg-green-700 transition-all">
                + Upgrade Now
              </Button>
            </Link>
          </div>
        </div>

        {/ Logos Section /}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8 border border-gray-100">
          <h3 className="text-xl font-medium text-gray-800 mb-6">Your Generated Logos</h3>

          {images.length === 0 ? (
            <p className="text-center text-gray-500 text-lg">
              No logos created yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {images.map((img, index) => (
                <div
                  key={index}
                  onClick={() => onDownload(img)}
                  className="group relative bg-white border border-gray-100 rounded-xl shadow-sm p-4 flex flex-col items-center text-center cursor-pointer transition-all hover:shadow-md"
                >
                  <Image
                    src={img.image}
                    alt={`Logo ${index}`}
                    width={150}
                    height={150}
                    className="object-contain rounded-lg mb-3 transition-transform group-hover:scale-105"
                  />
                  <p className="text-sm font-medium text-gray-700">{img.title || `Logo ${index + 1}`}</p>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/10 rounded-xl">
                    <span className="text-white font-medium text-sm">Download</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/ Format Selector /}
        <div className="bg-white rounded-xl shadow-sm p-6 flex flex-col sm:flex-row items-center justify-between border border-gray-100">
          <label htmlFor="format" className="text-gray-700 font-medium mb-2 sm:mb-0">
            Download Format
          </label>
          <select
            id="format"
            value={imageFormat}
            onChange={(e) => setImageFormat(e.target.value)}
            className="p-3 border border-gray-200 rounded-lg bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
          >
            <option value="png">PNG</option>
            <option value="jpg">JPG</option>
            <option value="svg">SVG</option>
            <option value="webp">WEBP</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default DashboardInfo;
*/







"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import { useUserDetail } from "../../_context/UserDetailContext";
import { supabase } from "../../../lib/supabaseClient";
import { Button } from "../../../components/ui/button";

const subscriptionIcons = {
  Starter: "/starter-icon.webp",
  Pro: "/pro-icon.webp",
  "Premium Credits": "/premium-icon.webp",
  Free: "/free-icon.webp",
};

const DEFAULT_ICON = "/free-icon.webp";

function DashboardInfo() {
  const { userDetail, setUserDetail } = useUserDetail();
  const [images, setImages] = useState([]);
  const [imageFormat, setImageFormat] = useState("png");
  const [loading, setLoading] = useState(true);

  const planNameMapping = {
    premium_credits_one_time: "Premium Credits",
    starter_one_time: "Starter",
    pro_monthly: "Pro",
  };

  const getUserPlan = () => {
    const raw = userDetail?.subscriptionPlan || "free";
    return planNameMapping[raw] || raw;
  };

  const currentCredits = userDetail?.credits || 0;
  const planIcon = subscriptionIcons[getUserPlan()] || DEFAULT_ICON;

  useEffect(() => {
    if (userDetail?.id) {
      fetchLogos();
    } else {
      setLoading(false);
    }
  }, [userDetail]);

  useEffect(() => {
    if (userDetail?.id) {
      fetchUserCredits();
    }
  }, []);

  const fetchUserCredits = async () => {
    try {
      const { data, error } = await supabase
        .from("users")
        .select("credits, subscriptionplan")
        .eq("id", userDetail.id)
        .single();

      if (error) {
        console.error("Error fetching credits:", error);
        toast.error("Failed to load credits");
      } else {
        setUserDetail((prev) => ({
          ...prev,
          credits: data.credits,
          subscriptionPlan: data.subscriptionplan,
        }));
      }
    } catch (err) {
      console.error("Unexpected error fetching credits:", err);
      toast.error("Failed to load credits");
    }
  };

  const fetchLogos = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("logos")
        .select("*")
        .eq("uid", userDetail.id)
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error fetching logos:", error);
        toast.error("Failed to load your logos");
      } else {
        setImages(data || []);
      }
    } catch (err) {
      console.error("Unexpected error:", err);
      toast.error("Failed to load your logos");
    } finally {
      setLoading(false);
    }
  };

  const onDownload = async (image) => {
    try {
      const response = await fetch(image.image);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(new Blob([blob]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `${image.title || "logo"}.${imageFormat}`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      toast.success("Download started!");
    } catch {
      toast.error("Download failed.");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-pulse text-xl text-gray-600">Loading dashboard…</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8 border border-gray-100">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-semibold text-gray-800">
                Hello, {userDetail?.name || "User"}
              </h1>
              <p className="text-gray-500 mt-1">
                Welcome to your dashboard. Manage your logos and subscription here.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Image
                src={planIcon}
                alt="subscription icon"
                width={48}
                height={48}
                className="rounded-full border border-gray-200 object-contain"
              />
              <div>
                <p className="text-sm text-gray-500">Your Plan</p>
                <p className="text-lg font-medium capitalize text-gray-800">
                  {getUserPlan()}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Credits */}
        <div className="bg-white rounded-xl shadow-sm p-6 flex flex-col md:flex-row items-center justify-between mb-8 border border-gray-100">
          <div className="flex items-center gap-3 mb-4 md:mb-0">
            <Image src="/coin.png" alt="Credits" width={24} height={24} />
            <h2 className="text-xl font-medium text-gray-800">
              {currentCredits > 0 ? `${currentCredits} Credits Left` : "No Credits Left"}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/create">
              <Button className="bg-indigo-600 text-white hover:bg-indigo-700 transition-all">
                + Create New Logo
              </Button>
            </Link>
            <Link href="/studio">
              <Button className="bg-teal-600 text-white hover:bg-teal-700 transition-all">
                + Create New Design
              </Button>
            </Link>
            <Link href="/pricing">
              <Button className="bg-green-600 text-white hover:bg-green-700 transition-all">
                + Upgrade Now
              </Button>
            </Link>
          </div>
        </div>

        {/* Logos Section */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8 border border-gray-100">
          <h3 className="text-xl font-medium text-gray-800 mb-6">Your Generated Logos</h3>

          {images.length === 0 ? (
            <p className="text-center text-gray-500 text-lg">
              No logos created yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {images.map((img, index) => (
                <div
                  key={index}
                  onClick={() => onDownload(img)}
                  className="group relative bg-white border border-gray-100 rounded-xl shadow-sm p-4 flex flex-col items-center text-center cursor-pointer transition-all hover:shadow-md"
                >
                  {img.image ? (
                    <Image
                      src={img.image}
                      alt={`Logo ${index}`}
                      width={150}
                      height={150}
                      className="object-contain rounded-lg mb-3 transition-transform group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-[150px] h-[150px] flex items-center justify-center bg-gray-100 rounded-lg text-gray-400 text-sm mb-3">
                      No image
                    </div>
                  )}
                  <p className="text-sm font-medium text-gray-700">
                    {img.title || `Logo ${index + 1}`}
                  </p>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/10 rounded-xl">
                    <span className="text-white font-medium text-sm">Download</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Format Selector */}
        <div className="bg-white rounded-xl shadow-sm p-6 flex flex-col sm:flex-row items-center justify-between border border-gray-100">
          <label htmlFor="format" className="text-gray-700 font-medium mb-2 sm:mb-0">
            Download Format
          </label>
          <select
            id="format"
            value={imageFormat}
            onChange={(e) => setImageFormat(e.target.value)}
            className="p-3 border border-gray-200 rounded-lg bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
          >
            <option value="png">PNG</option>
            <option value="jpg">JPG</option>
            <option value="svg">SVG</option>
            <option value="webp">WEBP</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default DashboardInfo;
