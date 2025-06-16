
/*
//app/layout.js 


import React from "react";
import { ClerkProvider } from "@clerk/nextjs";
import { Host_Grotesk } from "next/font/google";
import { Toaster } from "sonner";
import Footer from "./_components/Footer";
import CookieConsent from "../components/CookieConsent";

// Import your UserDetailProvider
import { UserDetailProvider } from "./_context/UserDetailContext";
import Provider from "./provider";

import "./globals.css";

const host_Grotesk = Host_Grotesk({
  subsets: ["latin"],
});

export const metadata = {
  title: "Craft Stunning Logos for Your Apps, Business, or Website at Warp Speed",
  description:
    "Effortlessly design unique, professional logos powered by AI. Whether you're building an app, launching a brand, or designing a website, our tool helps you create visually impactful logos in minutes—no design experience required!",
  openGraph: {
    title: "Craft Stunning Logos at Warp Speed",
    description:
      "Effortlessly design unique, professional logos powered by AI for your apps, business, or website. Create visually impactful logos in minutes!",
    url: "https://www.semplr.com",
    siteName: "Semplr",
    images: [
      {
        url: "https://www.semplr.com/og-image.jpg",
        width: 800,
        height: 600,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Craft Stunning Logos at Warp Speed",
    description:
      "Effortlessly design unique, professional logos powered by AI for your apps, business, or website. Create visually impactful logos in minutes!",
    creator: "@YourTwitterHandle",
  },
  alternates: {
    canonical: "https://www.semplr.com",
  },
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={`${host_Grotesk.className} pb-12`}>
          {/ ✅ Wrap your entire app in UserDetailProvider /}
          <UserDetailProvider>
            {/ ✅ Theme, header, error boundaries /}
            <Provider>
              {children}
              <CookieConsent />
              <Footer />
              <Toaster />
            </Provider>
          </UserDetailProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}

*/ 






// app/layout.js

import React from "react";
import { ClerkProvider } from "@clerk/nextjs";
import { Host_Grotesk } from "next/font/google";
import Footer from "./_components/Footer";
import CookieConsent from "../components/CookieConsent";
import { UserDetailProvider } from "./_context/UserDetailContext";
import Provider from "./provider";
import "./globals.css";

const host_Grotesk = Host_Grotesk({
  subsets: ["latin"],
});

export const metadata = {
  title: "Craft Stunning Logos for Your Apps, Business, or Website at Warp Speed",
  description:
    "Effortlessly design unique, professional logos powered by AI. Whether you're building an app, launching a brand, or designing a website, our tool helps you create visually impactful logos in minutes—no design experience required!",
  openGraph: {
    title: "Craft Stunning Logos at Warp Speed",
    description:
      "Effortlessly design unique, professional logos powered by AI for your apps, business, or website. Create visually impactful logos in minutes!",
    url: "https://www.semplr.com",
    siteName: "Semplr",
    images: [
      {
        url: "https://www.semplr.com/og-image.jpg",
        width: 800,
        height: 600,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Craft Stunning Logos at Warp Speed",
    description:
      "Effortlessly design unique, professional logos powered by AI for your apps, business, or website. Create visually impactful logos in minutes!",
    creator: "@YourTwitterHandle",
  },
  alternates: {
    canonical: "https://www.semplr.com",
  },
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={`${host_Grotesk.className} pb-12`}>
          <UserDetailProvider>
            <Provider>
              {children}
              <CookieConsent />
              <Footer />
              {/* ✅ Toaster is rendered safely inside Provider.jsx */}
            </Provider>
          </UserDetailProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}






