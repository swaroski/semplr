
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





/*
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
              {/ ✅ Toaster is rendered safely inside Provider.jsx /}
            </Provider>
          </UserDetailProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}

*/ 





// app/layout.jsx


import { Plus_Jakarta_Sans } from "next/font/google"; // Changed from Host_Grotesk
import "./globals.css";
import Provider from "./providers";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "sonner";
import Footer from "./_components/Footer";
import CookieConsent from "../components/CookieConsent";
import Script from "next/script";

// Configure the font
const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

// Metadata configuration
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
        url: "https://www.semplr.com/og-image.png",
        width: 800,
        height: 600,
        alt: "Semplr - AI Logo Generator",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Semplr - AI Logo Generator",
    description:
      "Effortlessly design unique, professional logos powered by AI for your apps, business, or website. Create visually impactful logos in minutes!",
    creator: "@YourTwitterHandle",
    images: ["https://www.semplr.com/og-image.png"],
  },
  alternates: {
    canonical: "https://www.semplr.com",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

// Separate viewport configuration
export const viewport = "width=device-width, initial-scale=1, maximum-scale=1";

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en" className={plusJakarta.variable}>
        <head>
          {/* Preconnect to Google Analytics */}
          <link rel="preconnect" href="https://www.googletagmanager.com" />
          <link rel="preconnect" href="https://www.google-analytics.com" />
          
          {/* Google Analytics Script */}
          <Script
            src="https://www.googletagmanager.com/gtag/js?id=G-YY1L0KNP3V"
            strategy="afterInteractive"
          />
          <Script
            id="google-analytics"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', 'G-YY1L0KNP3V', {
                  page_path: window.location.pathname,
                  cookie_flags: 'SameSite=None;Secure'
                });
              `,
            }}
          />
        </head>
        <body 
          className={`
            min-h-screen flex flex-col
            bg-background text-foreground
            antialiased
          `}
        >
          <Provider>
            <main className="flex-1">
              {children}
            </main>
            <CookieConsent />
            <Footer />
            <Toaster 
              position="top-center"
              toastOptions={{
                style: {
                  background: 'var(--background)',
                  color: 'var(--foreground)',
                  border: '1px solid var(--border)',
                },
                className: 'text-sm font-medium',
              }}
            />
          </Provider>
        </body>
      </html>
    </ClerkProvider>
  );
}