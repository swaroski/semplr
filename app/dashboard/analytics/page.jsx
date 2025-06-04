
"use client";

import React from 'react';
import DashboardLayout from '../_components/DashboardLayout';
import Analytics from '../_components/Analytics';
import { useUser } from "@clerk/nextjs";

export default function AnalyticsPage() {
  const { user } = useUser();

  if (!user) return null;

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl font-semibold text-gray-900 mb-8">Analytics</h1>
        <Analytics />
      </div>
    </DashboardLayout>
  );
}