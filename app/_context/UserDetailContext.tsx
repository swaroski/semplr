// _context/UserDetailContext.tsx

"use client";

import React, { createContext, useState, useEffect, useContext, ReactNode } from "react";
import { useUser } from "@clerk/nextjs";
import { supabase } from "../../lib/supabaseClient"; // Adjust path if needed!

interface UserDetail {
  id: string;
  name: string;
  email: string;
  credits: number;
  subscriptionPlan?: string;
}

interface UserDetailContextValue {
  userDetail: UserDetail | null;
  isLoading: boolean;
  setUserDetail: React.Dispatch<React.SetStateAction<UserDetail | null>>;
}

export const UserDetailContext = createContext<UserDetailContextValue>({
  userDetail: null,
  isLoading: true,
  setUserDetail: () => {},
});

export function UserDetailProvider({ children }: { children: ReactNode }) {
  const { isLoaded, user } = useUser();
  const [userDetail, setUserDetail] = useState<UserDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchUserDetail = async () => {
      if (!isLoaded) return; // Wait for Clerk to finish loading
      if (!user) {
        setUserDetail(null);
        setIsLoading(false);
        return;
      }

      try {
        // Fetch the user's data from Supabase
        const { data, error } = await supabase
          .from("users")
          .select("*")
          .eq("id", user.id)
          .single();

        if (error) {
          console.error("Error fetching user data from Supabase:", error);
          setUserDetail(null);
        } else if (data) {
          const primaryEmail = user.emailAddresses.find(
            (addr) => addr.id === user.primaryEmailAddressId
          )?.emailAddress;

          setUserDetail({
            id: data.id,
            name: data.name || `${user.firstName} ${user.lastName}`,
            email: primaryEmail || data.email || "",
            credits: data.credits || 0,
            subscriptionPlan: data.subscriptionplan || "free",
          });
        }
      } catch (err) {
        console.error("Unexpected error fetching user data:", err);
        setUserDetail(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserDetail();
  }, [isLoaded, user]);

  return (
    <UserDetailContext.Provider value={{ userDetail, isLoading, setUserDetail }}>
      {children}
    </UserDetailContext.Provider>
  );
}

export function useUserDetail() {
  return useContext(UserDetailContext);
}
