"use client";
import React from 'react';

export default function FAQ() {
  return (
    <div className="min-h-screen bg-[#fafafa] flex flex-col justify-center">
      {/* FAQ Section */}
      <div className="max-w-screen-xl mx-auto p-8">
        <h1 className="text-4xl font-bold text-center mb-8">Frequently Asked Questions</h1>

        <div className="space-y-8">
          <div className="flex flex-col">
            <h2 className="text-2xl font-semibold mb-2">What is Semplr?</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Semplr is a platform designed to help businesses create professional logos and branding materials easily. We provide intuitive tools to build custom logos, brand identities, and other creative assets, all without requiring prior design experience.
            </p>
          </div>

          <div className="flex flex-col">
            <h2 className="text-2xl font-semibold mb-2">How does Semplr work?</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Semplr offers an easy-to-use interface where users can customize logos, select brand colors, and download their design files. With our intuitive tools, you can adjust fonts, colors, sizes, and elements to create your perfect logo in just a few clicks.
            </p>
          </div>

          <div className="flex flex-col">
            <h2 className="text-2xl font-semibold mb-2">Do I need design experience to use Semplr?</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              No, you don’t need any design experience to use Semplr! Our platform is designed to be intuitive and easy for anyone, whether you're a business owner, a marketer, or a beginner. You can create a professional logo in minutes with our simple and customizable tools.
            </p>
          </div>

          <div className="flex flex-col">
            <h2 className="text-2xl font-semibold mb-2">Can I download my logo in different formats?</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Yes, you can download your logo in various formats such as PNG, SVG, and more. These formats allow for easy use on websites, business cards, marketing materials, and other branding items.
            </p>
          </div>

          <div className="flex flex-col">
            <h2 className="text-2xl font-semibold mb-2">Is there a free trial or any free features?</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Yes, Semplr offers a free version with basic features for creating logos. If you need access to more advanced design options or premium downloads, we also offer a paid subscription with additional tools and features.
            </p>
          </div>

          <div className="flex flex-col">
            <h2 className="text-2xl font-semibold mb-2">How do I get started?</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              To get started, simply sign up for a free account, and you can begin designing your logo right away. Explore our customization options, and once you're happy with your design, download it in the format of your choice.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
