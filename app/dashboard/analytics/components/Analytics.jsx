

"use client";

import React, { useContext, useMemo, useState } from 'react'; 
import { RealtimeContext } from '@/app/_context/RealtimeContext';
import { UserDetailContext } from '@/app/_context/UserDetailContext';
import { useUser } from "@clerk/nextjs";
import Sidebar from '../../_components/Sidebar';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import { ExportService } from '@/app/_services/ExportService';
import { toast } from 'sonner';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

export default function Analytics() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const { logos, stickers, portraits } = useContext(RealtimeContext);
  const { userDetail } = useContext(UserDetailContext);
  const { user } = useUser();

  const stats = useMemo(() => {
    return {
      totalImages: logos.length + stickers.length + portraits.length,
      logos: logos.length,
      stickers: stickers.length,
      portraits: portraits.length,
      creditsRemaining: userDetail?.credits || 0,
      creditsUsed: (logos.length + stickers.length + portraits.length) * 1,
    };
  }, [logos, stickers, portraits, userDetail]);

  const barChartData = {
    labels: ['Logos', 'Stickers', 'Portraits'],
    datasets: [
      {
        label: 'Number of Images',
        data: [stats.logos, stats.stickers, stats.portraits],
        backgroundColor: [
          'rgba(59, 130, 246, 0.5)',
          'rgba(239, 68, 68, 0.5)',
          'rgba(16, 185, 129, 0.5)'
        ],
        borderColor: [
          'rgb(59, 130, 246)',
          'rgb(239, 68, 68)',
          'rgb(16, 185, 129)'
        ],
        borderWidth: 1,
      },
    ],
  };

  const doughnutData = {
    labels: ['Used Credits', 'Remaining Credits'],
    datasets: [
      {
        data: [stats.creditsUsed, stats.creditsRemaining],
        backgroundColor: [
          'rgba(239, 68, 68, 0.5)',
          'rgba(16, 185, 129, 0.5)',
        ],
        borderColor: [
          'rgb(239, 68, 68)',
          'rgb(16, 185, 129)',
        ],
        borderWidth: 1,
      },
    ],
  };

  async function handleExport() {
    try {
      const data = [...logos, ...stickers, ...portraits].map(item => ({
        id: item.id,
        type: item.type,
        createdAt: item.createdAt,
        status: item.status || 'completed',
        credits: 1,
      }));

      await ExportService.exportAnalytics(data, 'csv');
      toast.success('Analytics data exported successfully');
    } catch (error) {
      console.error('Export failed:', error);
      toast.error('Failed to export analytics data');
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar 
        isOpen={isSidebarOpen} 
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
      />

      <div className={`transition-all duration-300 ${isSidebarOpen ? "ml-64" : "ml-20"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Page Title */}
          <h1 className="text-2xl font-semibold text-gray-900 mb-8">Analytics Dashboard</h1>

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-gray-500 text-sm font-medium">Total Images</h3>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.totalImages}</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-gray-500 text-sm font-medium">Credits Remaining</h3>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.creditsRemaining}</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-gray-500 text-sm font-medium">Most Generated</h3>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {Math.max(stats.logos, stats.stickers, stats.portraits) === stats.logos
                  ? 'Logos'
                  : Math.max(stats.logos, stats.stickers, stats.portraits) === stats.stickers
                  ? 'Stickers'
                  : 'Portraits'}
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-gray-500 text-sm font-medium">Generation Rate</h3>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {(stats.totalImages / Math.max(1, stats.creditsUsed)).toFixed(2)}
              </p>
            </div>
          </div>

          {/* Export Button */}
          <div className="flex justify-end mt-8">
            <button
              onClick={handleExport}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Export Data
            </button>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-lg font-semibold mb-4">Images by Type</h3>
              <div className="h-[300px]">
                <Bar 
                  data={barChartData} 
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        display: false,
                      },
                    },
                  }} 
                />
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-lg font-semibold mb-4">Credits Usage</h3>
              <div className="h-[300px]">
                <Doughnut 
                  data={doughnutData}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        position: 'bottom',
                      },
                    },
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}