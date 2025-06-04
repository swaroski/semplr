
/*
// app/dashboard/_components/LogoList.tsx
"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowDownTrayIcon } from "@heroicons/react/24/outline";
import { toast } from "sonner";

import { useUserDetail } from "../../_context/UserDetailContext";
import { supabase }      from "../../../lib/supabaseClient";

// We no longer need a standalone Logo interface,
// Supabase infers it from our Database types.

// ------------------------------------------------------------------
//  LogoList Component
// ------------------------------------------------------------------
export default function LogoList() {
  // Pull in user detail + loading flag from our context hook
  const { userDetail, isLoading: userLoading } = useUserDetail();

  // Local state for logos and their loading status
  const [logos, setLogos]             = useState<Array<{
    id: string;
    image: string;
    title: string;
    desc:  string;
    created_at: string;
    user_id: string;
  }>>([]);
  const [logosLoading, setLogosLoading] = useState(false);
  const [downloadLoading, setDownloadLoading] = useState<Record<string,boolean>>({});

  // ----------------------------------------------------------------
  // 1) Once we have a user ID, fetch their logos from Supabase
  // ----------------------------------------------------------------
  useEffect(() => {
  if (!userDetail?.id) return;

  const fetchLogos = async () => {
    setLogosLoading(true);
    try {
      const { data, error } = await supabase
        .from("logos")
        .select("*")
        .eq("user_id", userDetail.id)
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error fetching logos:", error);
        toast.error("Failed to load your logos");
      } else {
        setLogos(data || []);
      }
    } catch (err) {
      console.error("Unexpected error:", err);
      toast.error("Failed to load your logos");
    } finally {
      setLogosLoading(false);
    }
  };

  fetchLogos();
}, [userDetail]);

  // ---------------------------------------------------------------
  // 2) Download helper (handles base64 & blob URLs)
  // ---------------------------------------------------------------
  const downloadImage = async (logo: typeof logos[0], format: string) => {
    setDownloadLoading((s) => ({ ...s, [logo.id]: true }));
    try {
      let url = logo.image;

      // If base64 string, convert it to a blob URL
      if (url.startsWith("data:")) {
        const blob = await (await fetch(url)).blob();
        url = URL.createObjectURL(blob);
      }

      const res = await fetch(url);
      const blob = await res.blob();
      const link = document.createElement("a");
      link.href = URL.createObjectURL(new Blob([blob], { type: `image/${format}` }));
      link.download = `${logo.title || "logo"}.${format}`;
      document.body.append(link);
      link.click();
      link.remove();
      toast.success(`Downloaded ${format.toUpperCase()}`);
    } catch (err) {
      console.error("Download failed", err);
      toast.error("Download failed");
    } finally {
      setDownloadLoading((s) => ({ ...s, [logo.id]: false }));
    }
  };

  // ----------------------------------------------------------------
  // 3) Plan & Credits Helpers (from userDetail.publicMetadata)
  // ----------------------------------------------------------------
  const planNameMapping: Record<string,string> = {
    starter_one_time:        "Starter",
    pro_monthly:             "Pro",
    premium_credits_one_time:"Premium Credits",
  };
  const getUserPlan = (): string => {
  // If there’s no plan at all, show Free
  const planKey = userDetail?.subscriptionPlan;
  if (!planKey) {
    return "Free";
  }

  // If we have a human‐friendly mapping, use it…
  if (planNameMapping[planKey]) {
    return planNameMapping[planKey];
  }

  // Otherwise fall back to the raw planKey
  return planKey;
};
  const getRemainingCredits = () => userDetail?.credits ?? 0;

  // ----------------------------------------------------------------
  // 4) Render loading / auth states
  // ----------------------------------------------------------------
  if (userLoading) {
    return <div className="py-10 text-center">Loading user…</div>;
  }
  if (!userDetail?.id) {
    return (
      <div className="py-10 text-center text-red-500">
        You must sign in to view your dashboard.
      </div>
    );
  }
  if (logosLoading) {
    return <div className="py-10 text-center">Loading your logos…</div>;
  }

  // ----------------------------------------------------------------
  // 5) Final render: Plan, Credits, and Logos Grid
  // ----------------------------------------------------------------
  return (
    <div className="space-y-6 p-6">
      {/ Plan & Credits /}
      <div className="flex justify-between bg-white rounded-md shadow p-4">
        <div>
          <h3 className="font-semibold">Current Plan</h3>
          <p className="text-primary">{getUserPlan()}</p>
        </div>
        <div>
          <h3 className="font-semibold">Credits Remaining</h3>
          <p className="text-primary">{getRemainingCredits()}</p>
        </div>
      </div>

      {/ Logos Grid /}
      {logos.length === 0 ? (
        <div className="text-center text-gray-500 py-10">
          No logos yet — generate one and come back!
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {logos.map((logo) => (
            <div
              key={logo.id}
              className="relative group bg-white rounded-lg shadow overflow-hidden"
            >
              <Image
                src={logo.image}
                alt={logo.title}
                width={400}
                height={200}
                className="object-cover w-full h-40"
              />

              <div className="p-4 space-y-1">
                <h4 className="font-medium">{logo.title}</h4>
                <p className="text-sm text-gray-500">{logo.desc}</p>
                <p className="text-xs text-gray-400">
                  {new Date(logo.created_at).toLocaleDateString()}
                </p>
              </div>

              {/ Download Overlay /}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center space-x-2 transition">
                {["png", "jpg", "svg"].map((fmt) => (
                  <button
                    key={fmt}
                    onClick={() => downloadImage(logo, fmt)}
                    disabled={downloadLoading[logo.id]}
                    className="bg-white rounded px-3 py-1 flex items-center space-x-1 text-sm"
                  >
                    <ArrowDownTrayIcon className="h-4 w-4" />
                    <span>{fmt.toUpperCase()}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
*/



"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowDownTrayIcon } from "@heroicons/react/24/outline";
import { toast } from "sonner";

import { useUserDetail } from "../../_context/UserDetailContext";
import { supabase } from "../../../lib/supabaseClient";

export default function LogoList() {
  const { userDetail, isLoading: userLoading } = useUserDetail();

  const [logos, setLogos] = useState<Array<{
    id: string;
    image: string | null;
    title: string | null;
    desc: string | null;
    created_at: string | null;
    user_id: string;
  }>>([]);
  const [logosLoading, setLogosLoading] = useState(false);
  const [downloadLoading, setDownloadLoading] = useState<Record<string, boolean>>({});

  // Fetch logos when we have user ID
  useEffect(() => {
    if (!userDetail?.id) return;

    const fetchLogos = async () => {
      setLogosLoading(true);
      try {
        const { data, error } = await supabase
          .from("logos")
          .select("*")
          .eq("uid", userDetail.id) // your actual column is `uid`
          .order("created_at", { ascending: false });

        if (error) {
          console.error("Error fetching logos:", error);
          toast.error("Failed to load your logos");
        } else {
          // Map `uid` to `user_id` for your local type
          const mappedData = (data || []).map((row) => ({
            id: row.id,
            image: row.image,
            title: row.title,
            desc: row.desc,
            created_at: row.created_at,
            user_id: row.uid, // map uid → user_id
          }));
          setLogos(mappedData);
        }
      } catch (err) {
        console.error("Unexpected error:", err);
        toast.error("Failed to load your logos");
      } finally {
        setLogosLoading(false);
      }
    };

    fetchLogos();
  }, [userDetail]);

  const downloadImage = async (logo: typeof logos[0], format: string) => {
    setDownloadLoading((s) => ({ ...s, [logo.id]: true }));
    try {
      let url = logo.image || "";
      if (url.startsWith("data:")) {
        const blob = await (await fetch(url)).blob();
        url = URL.createObjectURL(blob);
      }
      const res = await fetch(url);
      const blob = await res.blob();
      const link = document.createElement("a");
      link.href = URL.createObjectURL(new Blob([blob], { type: `image/${format}` }));
      link.download = `${logo.title || "logo"}.${format}`;
      document.body.append(link);
      link.click();
      link.remove();
      toast.success(`Downloaded ${format.toUpperCase()}`);
    } catch (err) {
      console.error("Download failed", err);
      toast.error("Download failed");
    } finally {
      setDownloadLoading((s) => ({ ...s, [logo.id]: false }));
    }
  };

  const planNameMapping: Record<string, string> = {
    starter_one_time: "Starter",
    pro_monthly: "Pro",
    premium_credits_one_time: "Premium Credits",
  };
  const getUserPlan = (): string => {
    const planKey = userDetail?.subscriptionPlan;
    if (!planKey) return "Free";
    return planNameMapping[planKey] || planKey;
  };
  const getRemainingCredits = () => userDetail?.credits ?? 0;

  if (userLoading) {
    return <div className="py-10 text-center">Loading user…</div>;
  }
  if (!userDetail?.id) {
    return (
      <div className="py-10 text-center text-red-500">
        You must sign in to view your dashboard.
      </div>
    );
  }
  if (logosLoading) {
    return <div className="py-10 text-center">Loading your logos…</div>;
  }

  return (
    <div className="space-y-6 p-6">
      {/* Plan & Credits */}
      <div className="flex justify-between bg-white rounded-md shadow p-4">
        <div>
          <h3 className="font-semibold">Current Plan</h3>
          <p className="text-primary">{getUserPlan()}</p>
        </div>
        <div>
          <h3 className="font-semibold">Credits Remaining</h3>
          <p className="text-primary">{getRemainingCredits()}</p>
        </div>
      </div>

      {/* Logos Grid */}
      {logos.length === 0 ? (
        <div className="text-center text-gray-500 py-10">
          No logos yet — generate one and come back!
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {logos.map((logo) => (
            <div
              key={logo.id}
              className="relative group bg-white rounded-lg shadow overflow-hidden"
            >
              <Image
                src={logo.image || "/placeholder.png"}
                alt={logo.title || "Logo"}
                width={400}
                height={200}
                className="object-cover w-full h-40"
              />
              <div className="p-4 space-y-1">
                <h4 className="font-medium">{logo.title}</h4>
                <p className="text-sm text-gray-500">{logo.desc}</p>
                <p className="text-xs text-gray-400">
                  {logo.created_at
                    ? new Date(logo.created_at).toLocaleDateString()
                    : ""}
                </p>
              </div>
              {/* Download Overlay */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center space-x-2 transition">
                {["png", "jpg", "svg"].map((fmt) => (
                  <button
                    key={fmt}
                    onClick={() => downloadImage(logo, fmt)}
                    disabled={downloadLoading[logo.id]}
                    className="bg-white rounded px-3 py-1 flex items-center space-x-1 text-sm"
                  >
                    <ArrowDownTrayIcon className="h-4 w-4" />
                    <span>{fmt.toUpperCase()}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
