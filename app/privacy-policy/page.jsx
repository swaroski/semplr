// app/privacy-policy/page.js

import React from 'react';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-[#fafafa]">
      {/* Privacy Policy Section */}
      <div className="max-w-screen-xl mx-auto p-8">
        <h1 className="text-4xl font-bold text-center mb-4">Privacy Policy</h1>
        <p className="text-lg text-center mb-8">
          This Privacy Policy explains how we collect, use, and protect your personal information when you use our website and services.
        </p>

        <div className="flex flex-col items-start space-y-8">
          {/* Section 1 */}
          <h2 className="text-2xl font-semibold">1. Introduction</h2>
          <p className="max-w-3xl text-lg text-gray-700">
            At Semplr, we value your privacy and are committed to protecting your personal information. This policy outlines how we collect, use, and safeguard the data you provide when you visit our website and use our services.
          </p>

          {/* Section 2 */}
          <h2 className="text-2xl font-semibold">2. Information We Collect</h2>
          <div className="max-w-3xl text-lg text-gray-700">
            <p>
              We collect personal information that you voluntarily provide to us, such as:
            </p>
            <ul className="list-disc ml-6 mt-2">
              <li>Name</li>
              <li>Email address</li>
              <li>Billing information</li>
              <li>IP address</li>
              <li>Cookies and usage data</li>
            </ul>
          </div>

          {/* Section 3 */}
          <h2 className="text-2xl font-semibold">3. How We Use Your Information</h2>
          <div className="max-w-3xl text-lg text-gray-700">
            <p>
              We use the information we collect for various purposes, including:
            </p>
            <ul className="list-disc ml-6 mt-2">
              <li>Providing and improving our services</li>
              <li>Communicating with you regarding your account and transactions</li>
              <li>Sending you promotional content, if you've opted in</li>
              <li>Analyzing usage patterns to improve our website and services</li>
            </ul>
          </div>

          {/* Section 4 */}
          <h2 className="text-2xl font-semibold">4. Sharing Your Information</h2>
          <div className="max-w-3xl text-lg text-gray-700">
            <p>
              We do not sell or rent your personal information to third parties. However, we may share information with trusted third parties in the following cases:
            </p>
            <ul className="list-disc ml-6 mt-2">
              <li>To comply with legal obligations</li>
              <li>To provide services through our partners</li>
              <li>To protect our rights, property, and safety</li>
            </ul>
          </div>

          {/* Section 5 */}
          <h2 className="text-2xl font-semibold">5. Cookies and Tracking Technologies</h2>
          <div className="max-w-3xl text-lg text-gray-700">
            <p>
              Our website uses cookies and similar technologies to enhance your experience. Cookies allow us to:
            </p>
            <ul className="list-disc ml-6 mt-2">
              <li>Remember your preferences</li>
              <li>Analyze how our website is used</li>
              <li>Personalize content and ads</li>
            </ul>
            <p>
              You can manage your cookie preferences through your browser settings.
            </p>
          </div>

          {/* Section 6 */}
          <h2 className="text-2xl font-semibold">6. Data Security</h2>
          <p className="max-w-3xl text-lg text-gray-700">
            We implement security measures to protect your personal information from unauthorized access or disclosure. However, no method of transmission over the Internet or electronic storage is completely secure, and we cannot guarantee absolute security.
          </p>

          {/* Section 7 */}
          <h2 className="text-2xl font-semibold">7. Your Rights</h2>
          <div className="max-w-3xl text-lg text-gray-700">
            <p>
              You have the right to:
            </p>
            <ul className="list-disc ml-6 mt-2">
              <li>Access, update, or delete your personal information</li>
              <li>Opt-out of promotional communications</li>
              <li>Request a copy of the personal data we hold about you</li>
            </ul>
            <p>
              To exercise any of these rights, please contact us at [Insert Contact Email].
            </p>
          </div>

          {/* Section 8 */}
          <h2 className="text-2xl font-semibold">8. Changes to This Privacy Policy</h2>
          <p className="max-w-3xl text-lg text-gray-700">
            We may update this privacy policy from time to time. When we make significant changes, we will notify you by updating the "Last updated" date at the top of this page. We encourage you to periodically review this policy for any changes.
          </p>

          {/* Section 9 */}
          <h2 className="text-2xl font-semibold">9. Contact Us</h2>
          <div className="max-w-3xl text-lg text-gray-700">
            <p>
              If you have any questions about this Privacy Policy or our data practices, please contact us at:
            </p>
            <p>
              <a href="mailto:support@semplr.com" className="text-blue-500">
                support@semplr.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
