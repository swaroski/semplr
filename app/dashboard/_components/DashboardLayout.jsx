"use client";

import React, { useContext } from 'react';
import { UserDetailContext } from '../../_context/UserDetailContext';
import { NotificationContext } from '../../_context/NotificationContext';
import Image from 'next/image';
import Link from 'next/link';
import NotificationBell from './NotificationBell';
import { 
  HomeIcon, 
  PhotoIcon, 
  ChartBarIcon, 
  CogIcon,
  PlusCircleIcon
} from '@heroicons/react/24/outline';

const navigation = [
  { name: 'Overview', href: '/dashboard', icon: HomeIcon },
  { name: 'My Images', href: '/dashboard/images', icon: PhotoIcon },
  { name: 'Analytics', href: '/dashboard/analytics', icon: ChartBarIcon },
  { name: 'Settings', href: '/dashboard/settings', icon: CogIcon },
];

export default function DashboardLayout({ children }) {
  const { userDetail } = useContext(UserDetailContext);
  const { unreadCount } = useContext(NotificationContext);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="fixed inset-y-0 left-0 w-64 bg-white border-r border-gray-200 hidden md:block">
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="h-16 flex items-center px-6 border-b">
            <Link href="/">
              <Image src="/logo.png" alt="Logo" width={120} height={40} priority />
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="group flex items-center px-4 py-2 text-sm font-medium rounded-lg text-gray-600 hover:bg-gray-50"
              >
                <item.icon className="mr-3 h-5 w-5 flex-shrink-0" />
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Create New Buttons */}
          <div className="p-4 space-y-3 border-t">
            <Link href="/create">
              <button className="w-full flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">
                <PlusCircleIcon className="mr-2 h-5 w-5" />
                Create New Logo
              </button>
            </Link>
            <Link href="/studio">
              <button className="w-full flex items-center justify-center px-4 py-2 text-sm font-medium text-indigo-600 bg-indigo-50 rounded-lg hover:bg-indigo-100">
                <PlusCircleIcon className="mr-2 h-5 w-5" />
                Create New Design
              </button>
            </Link>
          </div>

          {/* User Profile */}
          <div className="p-4 border-t">
            <div className="flex items-center gap-3">
              <div className="flex-shrink-0">
                {userDetail?.profileImage ? (
                  <Image
                    src={userDetail.profileImage}
                    alt={userDetail.name}
                    width={40}
                    height={40}
                    className="rounded-full"
                  />
                ) : (
                  <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center">
                    <span className="text-sm font-medium text-indigo-600">
                      {userDetail?.name?.[0]?.toUpperCase()}
                    </span>
                  </div>
                )}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">{userDetail?.name}</p>
                <p className="text-xs text-gray-500">{userDetail?.email}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="md:pl-64">
        {/* Top Navigation */}
        <div className="sticky top-0 z-10 bg-white border-b border-gray-200">
          <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
            {/* Mobile menu button */}
            <button
              type="button"
              className="md:hidden text-gray-500 hover:text-gray-600"
            >
              <span className="sr-only">Open sidebar</span>
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            {/* Right side items */}
            <div className="flex items-center gap-4">
              <NotificationBell count={unreadCount} />
              <div className="bg-indigo-50 px-3 py-1 rounded-lg flex items-center">
                <Image src="/coin.png" alt="Credits" width={20} height={20} className="mr-2" />
                <span className="text-indigo-600 font-medium">{userDetail?.credits || 0} Credits</span>
              </div>
            </div>
          </div>
        </div>

        {/* Page Content */}
        <main className="py-6 px-4 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}