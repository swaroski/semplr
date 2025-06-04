"use client";

import React from "react";

export default function FAQ() {
  return (
    <main className="min-h-screen bg-[#fafafa] flex flex-col justify-center">
      {/* FAQ Section */}
      <section className="max-w-screen-xl mx-auto p-8">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-bold">Frequently Asked Questions</h1>
          <p className="text-lg text-gray-700 mt-4">
            Find answers to the most common questions about our AI Logo Generator.
          </p>
        </header>

        <div className="space-y-8">
          <article className="space-y-2">
            <h2 className="text-2xl font-semibold">What is our AI Logo Generator?</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Our AI Logo Generator is an innovative platform that uses artificial intelligence to create custom, professional logos tailored to your brand's identity. It helps businesses, startups, and individuals establish a powerful visual identity quickly and effortlessly.
            </p>
          </article>

          <article className="space-y-2">
            <h2 className="text-2xl font-semibold">How does the AI Logo Generator work?</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Our system leverages advanced machine learning algorithms to analyze your brand input and generate a range of unique logo designs. Simply provide some details about your brand, and our tool will offer you several logo options that you can further customize to meet your needs.
            </p>
          </article>

          <article className="space-y-2">
            <h2 className="text-2xl font-semibold">Do I need any design experience?</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Not at all! Our platform is designed for everyone—even if you have no design experience. Our intuitive interface makes it easy to create a professional logo in minutes.
            </p>
          </article>

          <article className="space-y-2">
            <h2 className="text-2xl font-semibold">In which formats can I download my logo?</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              You can download your logo in several formats including PNG, SVG, and JPEG, ensuring that your logo is versatile for web use, print, and other media.
            </p>
          </article>

          <article className="space-y-2">
            <h2 className="text-2xl font-semibold">Is there a free trial or free version available?</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Yes! We offer a free version with essential features so you can try out our AI Logo Generator. For more advanced customization options, higher resolution downloads, and additional features, we offer premium subscription plans.
            </p>
          </article>

          <article className="space-y-2">
            <h2 className="text-2xl font-semibold">How do I get started?</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Getting started is simple—sign up for an account, provide some basic details about your brand, and let our AI generate a selection of logo designs. From there, choose your favorite design, customize it further if needed, and download it in your desired format.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
