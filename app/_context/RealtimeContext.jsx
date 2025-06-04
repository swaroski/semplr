"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import { UserDetailContext } from "./UserDetailContext";
import { useUser } from "@clerk/nextjs";

export const RealtimeContext = createContext({
  logos: [],
  stickers: [],
  portraits: [],
  inProgress: [],
  lastUpdated: null,
});

export function RealtimeProvider({ children }) {
  const { userDetail } = useContext(UserDetailContext);
  const { user } = useUser();
  const [realtimeData, setRealtimeData] = useState({
    logos: [],
    stickers: [],
    portraits: [],
    inProgress: [],
    lastUpdated: null,
  });

  useEffect(() => {
    if (!userDetail?.uid || !user) return;

    const supabase = createClientComponentClient();

    // Helper function to load data initially
    const loadData = async (table, filters = []) => {
      let query = supabase.from(table).select("*");
      filters.forEach(({ column, operator, value }) => {
        query = query.eq(column, value);
      });
      const { data, error } = await query;
      if (error) {
        console.error(`Error fetching ${table}:`, error.message);
        return [];
      }
      return data.map(item => ({
        ...item,
        type: table.slice(0, -1) // Remove 's' to get singular type
      }));
    };

    // Initial data load
    const loadAllData = async () => {
      const [logos, stickers, portraits, inProgress] = await Promise.all([
        loadData("logos", [{ column: "user_email", operator: "eq", value: userDetail.userEmail }]),
        loadData("stickers", [{ column: "user_email", operator: "eq", value: userDetail.userEmail }]),
        loadData("portraits", [{ column: "user_email", operator: "eq", value: userDetail.userEmail }]),
        loadData("generations", [
          { column: "user_id", operator: "eq", value: userDetail.uid },
          { column: "status", operator: "eq", value: "processing" }
        ])
      ]);

      setRealtimeData({
        logos,
        stickers,
        portraits,
        inProgress,
        lastUpdated: new Date().toISOString(),
      });
    };

    loadAllData();

    // Real-time subscriptions for each table
    const subscriptions = [];

    const subscribeToTable = (table, filters = [], updateKey) => {
      let channel = supabase.channel(`realtime:${table}`);
      let filterString = filters.map(({ column, value }) => `${column}=eq.${value}`).join("&");

      channel = channel
        .on(
          "postgres_changes",
          { event: "*", schema: "public", table, filter: filterString },
          (payload) => {
            // Reload the specific data when changes happen
            loadData(table, filters).then(data => {
              setRealtimeData(prev => ({
                ...prev,
                [updateKey]: data,
                lastUpdated: new Date().toISOString(),
              }));
            });
          }
        )
        .subscribe();

      subscriptions.push(channel);
    };

    subscribeToTable("logos", [{ column: "user_email", value: userDetail.userEmail }], "logos");
    subscribeToTable("stickers", [{ column: "user_email", value: userDetail.userEmail }], "stickers");
    subscribeToTable("portraits", [{ column: "user_email", value: userDetail.userEmail }], "portraits");
    subscribeToTable("generations", [
      { column: "user_id", value: userDetail.uid },
      { column: "status", value: "processing" }
    ], "inProgress");

    return () => {
      subscriptions.forEach(channel => {
        supabase.removeChannel(channel);
      });
    };
  }, [userDetail?.uid, userDetail?.userEmail, user]);

  return (
    <RealtimeContext.Provider value={realtimeData}>
      {children}
    </RealtimeContext.Provider>
  );
}
