// app/legal-terms/page.js

import React from 'react';

export default function LegalTerms() {
  return (
    <div className="min-h-screen bg-[#fafafa]">
      {/* Legal Terms Section */}
      <div className="max-w-screen-xl mx-auto p-8">
        <h1 className="text-4xl font-bold text-center mb-4">Terms and Conditions</h1>
        <p className="text-lg text-center mb-8">
          Please read these Terms and Conditions carefully before using our services. By accessing or using our website and services, you agree to be bound by these terms.
        </p>

        <div className="flex flex-col items-center text-center space-y-8">
          <h2 className="text-2xl font-semibold">1. Introduction</h2>
          <p className="max-w-3xl text-lg text-gray-700">
            Welcome to Simplr! By accessing or using our website and services, you agree to comply with the following Terms and Conditions. If you do not agree with any part of these terms, please refrain from using our services.
          </p>

          <h2 className="text-2xl font-semibold">2. Acceptance of Terms</h2>
          <p className="max-w-3xl text-lg text-gray-700">
            By using our services, you agree to abide by the terms outlined in this agreement. If you disagree with any of these terms, please cease using our website and services immediately.
          </p>

          <h2 className="text-2xl font-semibold">3. Changes to Terms</h2>
          <p className="max-w-3xl text-lg text-gray-700">
            We reserve the right to modify, amend, or update these terms at any time without prior notice. Changes will be effective immediately upon posting. Please review this page periodically for updates.
          </p>

          <h2 className="text-2xl font-semibold">4. Use of Service</h2>
          <p className="max-w-3xl text-lg text-gray-700">
            You agree to use our services in compliance with all applicable laws and regulations. You may not use our services for any unlawful or prohibited activity, including fraud, spam, or hacking.
          </p>

          <h2 className="text-2xl font-semibold">5. Intellectual Property</h2>
          <p className="max-w-3xl text-lg text-gray-700">
            All content, design, logos, trademarks, and intellectual property on our website are owned by Simplr and protected by copyright laws. You are prohibited from using these assets without our prior written consent.
          </p>

          <h2 className="text-2xl font-semibold">6. Payment and Billing</h2>
          <p className="max-w-3xl text-lg text-gray-700">
            If your use of the services requires payment, you agree to provide accurate billing information and make timely payments. All fees are subject to change at our discretion.
          </p>

          <h2 className="text-2xl font-semibold">7. Privacy Policy</h2>
          <p className="max-w-3xl text-lg text-gray-700">
            Your use of our services is governed by our Privacy Policy, which explains how we collect, store, and protect your personal data. Please review our Privacy Policy before using our services.
          </p>

          <h2 className="text-2xl font-semibold">8. Limitation of Liability</h2>
          <p className="max-w-3xl text-lg text-gray-700">
            We are not liable for any indirect, incidental, or consequential damages resulting from the use or inability to use our services. Our liability is limited to the maximum extent permitted by law.
          </p>

          <h2 className="text-2xl font-semibold">9. Termination</h2>
          <p className="max-w-3xl text-lg text-gray-700">
            We reserve the right to suspend or terminate your access to our services for any reason, including violation of these terms or engaging in unlawful activities.
          </p>

          <h2 className="text-2xl font-semibold">10. Governing Law</h2>
          <p className="max-w-3xl text-lg text-gray-700">
            These terms are governed by the laws of [Your Jurisdiction]. Any disputes arising from these terms will be handled in the courts located in [Your Jurisdiction].
          </p>

          <h2 className="text-2xl font-semibold">11. Contact Us</h2>
          <p className="max-w-3xl text-lg text-gray-700">
            For any questions or concerns regarding these Terms and Conditions, please contact us at:
            <br />
            Email: [Your Email Address] <br />
            Address: [Your Business Address] <br />
            Phone: [Your Phone Number]
          </p>

          <h2 className="text-2xl font-semibold">12. Conclusion</h2>
          <p className="max-w-3xl text-lg text-gray-700">
            By using our services, you acknowledge that you have read, understood, and agreed to these Terms and Conditions.
          </p>
        </div>
      </div>
    </div>
  );
}
