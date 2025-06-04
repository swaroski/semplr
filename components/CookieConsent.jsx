"use client";

import { useEffect, useState } from "react";

export default function CookieConsent() {
  const [showConsent, setShowConsent] = useState(false);

  useEffect(() => {
    // Check if a cookie consent decision exists
    const consent = localStorage.getItem("cookieConsent");
    if (!consent) {
      setShowConsent(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookieConsent", "accepted");
    setShowConsent(false);
    // Here you might load third-party scripts that set cookies
  };

  const handleDecline = () => {
    localStorage.setItem("cookieConsent", "declined");
    setShowConsent(false);
    // Optionally, disable or remove tracking/advertising scripts
  };

  if (!showConsent) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-800 text-white p-4 z-50 flex flex-col md:flex-row items-center justify-between">
      <div className="mb-2 md:mb-0">
        <p className="text-sm">
          We use cookies to ensure you get the best experience on our website. By continuing to use this site, you agree to our use of cookies.
        </p>
      </div>
      <div className="flex gap-2">
        <button
          onClick={handleAccept}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded"
        >
          Accept Cookies
        </button>
        <button
          onClick={handleDecline}
          className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded"
        >
          Decline
        </button>
      </div>
    </div>
  );
}
