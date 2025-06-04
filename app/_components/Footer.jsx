"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname } from "next/navigation"; // Import to get the current route

export default function Footer() {
  const pathname = usePathname(); // Get the current route

  // Hide the header on specific pages
  if (pathname === "/logo-pro") {
    return null;
  }
  return (
    <footer className="bg-indigo-700 text-white py-10 pb-8 mt-60"> {/* Added pb-12 for bottom padding */}
      <div className="max-w-screen-xl mx-auto px-0">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0">
          {/* Logo Section */}
          <div className="flex justify-center items-center space-x-3">
            <Link href="/" className="flex items-center space-x-2">
              <span className="font-bold text-lg">Semplr</span>
            </Link>
          </div>

          {/* Footer Links */}
          <div className="flex space-x-8 text-sm items-center">
            <Link href="/about-us" className="hover:text-gray-400">About Us</Link>
            <Link href="/faq" className="hover:text-gray-400">FAQ</Link>
            <Link href="/privacy-policy" className="hover:text-gray-400">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-gray-400">Terms of Service</Link>
            <Link href="/sitemap" className="hover:text-gray-400">Site Map</Link>
        
          </div>

          {/* Social Media Links (Example) */}
          <div className="flex space-x-6 text-2xl">
            <Link href="https://twitter.com" target="_blank" className="hover:text-gray-400">
              <i className="fab fa-twitter"></i> {/* Twitter Icon */}
            </Link>
            <Link href="https://facebook.com" target="_blank" className="hover:text-gray-400">
              <i className="fab fa-facebook"></i> {/* Facebook Icon */}
            </Link>
            <Link href="https://linkedin.com" target="_blank" className="hover:text-gray-400">
              <i className="fab fa-linkedin"></i> {/* LinkedIn Icon */}
            </Link>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="text-center mt-8 text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Semplr. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
