"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import { UserDetailContext } from "./UserDetailContext";
import { useUser } from "@clerk/nextjs";

export const NotificationContext = createContext({
  notifications: [],
  unreadCount: 0,
  markAsRead: () => {},
  clearAll: () => {},
  loading: true,
  error: null,
});

export function NotificationProvider({ children }) {
  const { userDetail } = useContext(UserDetailContext);
  const { user } = useUser();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!userDetail?.uid || !user) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    const supabase = createClientComponentClient();

    // Load initial notifications
    const loadNotifications = async () => {
      const { data, error } = await supabase
        .from("notifications")
        .select("*")
        .eq("user_id", userDetail.uid)
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error fetching notifications:", error.message);
        setError(error);
      } else {
        setNotifications(data);
      }
      setLoading(false);
    };

    loadNotifications();

    // Set up real-time updates
    const channel = supabase
      .channel("realtime:notifications")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "notifications",
          filter: `user_id=eq.${userDetail.uid}`,
        },
        (payload) => {
          console.log("Notification change detected:", payload);

          if (["INSERT", "UPDATE"].includes(payload.eventType)) {
            loadNotifications();
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [userDetail?.uid, user]);

  const markAsRead = async (notificationId) => {
    if (!userDetail?.uid) return;

    const supabase = createClientComponentClient();
    const { error } = await supabase
      .from("notifications")
      .update({
        read: true,
        read_at: new Date().toISOString(),
      })
      .eq("id", notificationId);

    if (error) {
      console.error("Error marking notification as read:", error.message);
      throw error;
    }
  };

  const clearAll = async () => {
    if (!userDetail?.uid) return;

    const supabase = createClientComponentClient();
    const { error } = await supabase
      .from("notifications")
      .update({
        read: true,
        read_at: new Date().toISOString(),
      })
      .eq("user_id", userDetail.uid)
      .eq("read", false);

    if (error) {
      console.error("Error clearing notifications:", error.message);
      throw error;
    }
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        markAsRead,
        clearAll,
        loading,
        error,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}
