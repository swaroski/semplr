// app/sitemap/page.js

import React from 'react';

export default function Sitemap() {
  return (
    <div className="min-h-screen bg-[#fafafa]">
      {/* Sitemap Section */}
      <div className="max-w-screen-xl mx-auto p-8">
        <h1 className="text-4xl font-bold text-center mb-4">Sitemap</h1>
        <p className="text-lg text-center mb-8">
          Below is a structured map of all the important pages and sections on our website. Feel free to navigate through the links below for easy access to each page.
        </p>

        <div className="flex flex-col items-start space-y-8">
          <h2 className="text-2xl font-semibold">1. Home</h2>
          <p className="max-w-3xl text-lg text-gray-700">
            - <a href="/" className="text-blue-500">Home</a>
          </p>

          <h2 className="text-2xl font-semibold">2. About</h2>
          <p className="max-w-3xl text-lg text-gray-700">
            - <a href="/about-us" className="text-blue-500">About Us</a>
          </p>

          <h2 className="text-2xl font-semibold">3. Services</h2>
          <p className="max-w-3xl text-lg text-gray-700">
            - <a href="/logo-pro" className="text-blue-500">LogoPro</a>
            - <a href="/features" className="text-blue-500">Features</a>
          </p>

          <h2 className="text-2xl font-semibold">4. Legal</h2>
          <p className="max-w-3xl text-lg text-gray-700">
            - <a href="/terms-of-service" className="text-blue-500">Terms and Conditions</a>
            - <a href="/privacy-policy" className="text-blue-500">Privacy Policy</a>
            - <a href="/cookie-policy" className="text-blue-500">Cookie Policy</a>
          </p>

          <h2 className="text-2xl font-semibold">5. Contact</h2>
          <p className="max-w-3xl text-lg text-gray-700">
            - <a href="/contact-us" className="text-blue-500">Contact Us</a>
          </p>

          <h2 className="text-2xl font-semibold">6. FAQ</h2>
          <p className="max-w-3xl text-lg text-gray-700">
            - <a href="/faq" className="text-blue-500">Frequently Asked Questions</a>
          </p>

          <h2 className="text-2xl font-semibold">7. Additional Links</h2>
          <p className="max-w-3xl text-lg text-gray-700">
            - <a href="/blog" className="text-blue-500">Blog</a>
            - <a href="/portfolio" className="text-blue-500">Portfolio</a>
            - <a href="/testimonials" className="text-blue-500">Testimonials</a>
          </p>
        </div>
      </div>
    </div>
  );
}
