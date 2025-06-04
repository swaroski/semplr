/*

"use client";

import React, { useEffect, useState } from "react";
import Header from "./_components/Header";
import { useUser } from "@clerk/nextjs";
import { UserDetailContext } from "./_context/UserDetailContext";
import axios from "axios";

function Provider({ children }) {
  const { user } = useUser(); // Clerk user
  const [userDetail, setUserDetail] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (user && user.id) {
      CheckUserAuth();
    } else {
      console.warn("Clerk user is not authenticated.");
    }
  }, [user]);

  const CheckUserAuth = async () => {
    try {
      console.log("Calling Cloud Function to fetch UID...");

      // Fetch UID using Clerk user token
      const response = await fetch(
        "https://us-central1-ai-logo-generator-78ec4.cloudfunctions.net/returnAuthenticatedMessage",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${user?.id}`, // Clerk user ID passed as token
          },
          body: JSON.stringify({ text: "Hello from Provider" }),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to fetch UID. Server response: ${errorText}`);
      }

      const data = await response.json();
      const uid = data.message.split("UID '")[1]?.split("'")[0];

      if (!uid) {
        throw new Error("UID extraction failed from Cloud Function response.");
      }

      console.log("Fetched UID:", uid);

      // Check if the user already exists in Firestore
      const result = await axios.post("/api/users", {
        uid, // Pass UID to Firestore
        userName: user?.fullName,
        userEmail: user?.primaryEmailAddress?.emailAddress,
      });

      console.log("User data saved to Firestore:", result.data);
      setUserDetail(result.data);
    } catch (error) {
      console.error("Error fetching UID or saving user data:", error);
      setError("Failed to fetch UID or save user data.");
    }
  };

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div>
      <UserDetailContext.Provider value={{ userDetail, setUserDetail }}>
        <Header />
        {children}
      </UserDetailContext.Provider>
    </div>
  );
}

export default Provider;

*/




// app/provider.jsx
"use client";

import React, { useState, useEffect, createContext, useContext } from "react";
import { ClerkLoaded, SignedIn, SignedOut, useUser } from "@clerk/nextjs";
import Header from "./_components/Header";
import axios from "axios";
import { Toaster } from "sonner";

/** @typedef {{ id:string; name:string; email:string; credits:number; subscriptionPlan?:string }} UserDetail */

const UserDetailContext = createContext({
  userDetail: /** @type {UserDetail|null} */(null),
  setUserDetail: () => {},
  isLoading: true,
});

export function useUserDetail() {
  return useContext(UserDetailContext);
}

export default function Provider({ children }) {
  const { isLoaded: clerkLoaded, user } = useUser();
  const [userDetail, setUserDetail] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!clerkLoaded) return;

    if (!user) {
      setUserDetail(null);
      setIsLoading(false);
      return;
    }

    (async () => {
      try {
        const { data } = await axios.post("/api/users", {
          uid: user.id,
          userName: user.fullName,
          userEmail: user.primaryEmailAddress?.emailAddress,
        });
        setUserDetail(data);
      } catch (err) {
        console.error("⚠️ Failed to upsert user:", err);
        setUserDetail(null);
      } finally {
        setIsLoading(false);
      }
    })();
  }, [clerkLoaded, user]);

  return (
    <>
      {isMounted && <Toaster />}
      <ClerkLoaded>
        <SignedIn>
          <UserDetailContext.Provider value={{ userDetail, setUserDetail, isLoading }}>
            <Header />
            {children}
          </UserDetailContext.Provider>
        </SignedIn>
        <SignedOut>
          <Header />
          {children}
        </SignedOut>
      </ClerkLoaded>
    </>
  );
}
