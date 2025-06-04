

"use client";

import React, { useEffect, useState } from "react";
import Header from "./_components/Header";
import { useUser } from "@clerk/nextjs";
import { UserDetailContext } from "./_context/UserDetailContext";
import { RealtimeProvider } from "./_context/RealtimeContext";
import { NotificationProvider } from "./_context/NotificationContext";
import axios from "axios";

function Providers({ children }) {
  const { user, isLoaded, isSignedIn } = useUser(); // 🔐 Add isLoaded & isSignedIn
  const [userDetail, setUserDetail] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isLoaded) return;

    if (isSignedIn && user?.id) {
      CheckUserAuth();
    } else {
      console.warn("Clerk user is not authenticated.");
    }
  }, [isLoaded, isSignedIn, user]);

  const CheckUserAuth = async () => {
    try {
      if (!user?.id || !user?.primaryEmailAddress?.emailAddress || !user?.fullName) {
        console.warn("User info incomplete:", user);
        return;
      }

      console.log("Calling Cloud Function to fetch UID...");

      const response = await fetch(
        "https://us-central1-ai-logo-generator-78ec4.cloudfunctions.net/returnAuthenticatedMessage",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${user.id}`,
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

      if (!uid) throw new Error("UID extraction failed.");

      console.log("Fetched UID:", uid);

      const result = await axios.post("/api/users", {
        uid,
        userName: user.fullName,
        userEmail: user.primaryEmailAddress.emailAddress,
      });

      console.log("User data saved to Firestore:", result.data);
      setUserDetail(result.data);
    } catch (err) {
      console.error("Error fetching UID or saving user data:", err);
      setError("Failed to fetch UID or save user data.");
    }
  };

  if (error) return <div>Error: {error}</div>;

  return (
    <UserDetailContext.Provider value={{ userDetail, setUserDetail }}>
      <RealtimeProvider>
        <NotificationProvider>
          <Header />
          {children}
        </NotificationProvider>
      </RealtimeProvider>
    </UserDetailContext.Provider>
  );
}

export default Providers;