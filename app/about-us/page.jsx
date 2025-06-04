"use client";
import React from 'react';

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-[#fafafa] flex flex-col justify-center">
      {/* About Us Section */}
      <div className="max-w-screen-xl mx-auto p-8">
        <h1 className="text-4xl font-bold text-center mb-8">About Us</h1>
        <p className="text-lg text-center mb-12 max-w-4xl mx-auto">
          Welcome to Semplr! We are a team of passionate creators and innovators committed to helping businesses bring their vision to life through stunning logo designs and branding tools. Our goal is to empower businesses with creative resources that make branding simple, efficient, and fun.
        </p>

        <div className="space-y-12">
          <div className="flex flex-col items-center text-center">
            <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              At Semplr, we believe that every business deserves a unique and professional brand identity. We strive to provide intuitive tools that make it easy for anyone to create beautiful logos, designs, and brand assets without needing any design experience.
            </p>
          </div>

          <div className="flex flex-col items-center text-center">
            <h2 className="text-2xl font-semibold mb-4">Our Team</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Our team consists of talented designers, developers, and strategists who are passionate about helping businesses succeed. With years of experience in the design and tech industry, we bring together creativity and technology to build solutions that work.
            </p>
          </div>

          <div className="flex flex-col items-center text-center">
            <h2 className="text-2xl font-semibold mb-4">Our Values</h2>
            <ul className="list-disc text-left text-lg text-gray-700 max-w-3xl mx-auto space-y-2">
              <li>Creativity: We strive to push the boundaries of design and creativity.</li>
              <li>Collaboration: We believe in working closely with our clients to bring their ideas to life.</li>
              <li>Quality: We are committed to providing top-notch quality in every design we create.</li>
              <li>Innovation: We embrace new technologies and methods to continuously improve our services.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
