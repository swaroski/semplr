




"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from 'next/navigation';
import { Button } from "../../../components/ui/button";
import {
  LayoutDashboard,
  Image as ImageIcon,
  Settings,
  BarChart,
  Menu,
  Users,
  Film,
  Download
} from "lucide-react";

export default function Sidebar({ isOpen, toggleSidebar }) {
  const pathname = usePathname();

  const menuItems = [
    { 
      name: "Dashboard", 
      icon: <LayoutDashboard size={20} />, 
      href: "/dashboard",
      bgColor: "hover:bg-blue-100 dark:hover:bg-blue-900",
      activeColor: "bg-blue-100 dark:bg-blue-900",
      iconColor: "text-blue-600"
    },
    { 
      name: "Images", 
      icon: <ImageIcon size={20} />, 
      href: "/dashboard/images",
      bgColor: "hover:bg-purple-100 dark:hover:bg-purple-900",
      activeColor: "bg-purple-100 dark:bg-purple-900",
      iconColor: "text-purple-600",
      subItems: [
        { name: "All Images", href: "/dashboard/images" },
        { name: "Logos", href: "/dashboard/images?type=logo" },
        { name: "Portraits", href: "/dashboard/images?type=portrait" },
        { name: "Stickers", href: "/dashboard/images?type=sticker" }
      ]
    },
    { 
      name: "Analytics", 
      icon: <BarChart size={20} />, 
      href: "/dashboard/analytics",
      bgColor: "hover:bg-green-100 dark:hover:bg-green-900",
      activeColor: "bg-green-100 dark:bg-green-900",
      iconColor: "text-green-600"
    },
     /*
    { 
      name: "Community", 
      icon: <Users size={20} />, 
      href: "/dashboard/community",
      bgColor: "hover:bg-pink-100 dark:hover:bg-pink-900",
      activeColor: "bg-pink-100 dark:bg-pink-900",
      iconColor: "text-pink-600"
    },
    { 
      name: "Media", 
      icon: <Film size={20} />, 
      href: "/dashboard/media",
      bgColor: "hover:bg-yellow-100 dark:hover:bg-yellow-900",
      activeColor: "bg-yellow-100 dark:bg-yellow-900",
      iconColor: "text-yellow-600"
    },
    { 
      name: "Downloads", 
      icon: <Download size={20} />, 
      href: "/dashboard/downloads",
      bgColor: "hover:bg-indigo-100 dark:hover:bg-indigo-900",
      activeColor: "bg-indigo-100 dark:bg-indigo-900",
      iconColor: "text-indigo-600"
    },
    */
    { 
      name: "Settings", 
      icon: <Settings size={20} />, 
      href: "/dashboard/settings",
      bgColor: "hover:bg-gray-100 dark:hover:bg-gray-800",
      activeColor: "bg-gray-100 dark:bg-gray-800",
      iconColor: "text-gray-600"
    },
  ];

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        className="fixed top-16 -mt-9 left-4 z-50 md:hidden text-gray-600 hover:text-gray-900"
        onClick={toggleSidebar}
      >
        <Menu size={24} />
      </button>

      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 h-full bg-white dark:bg-gray-900 shadow-lg transition-all duration-300 z-40 
        ${isOpen ? "w-64" : "w-20"} 
        ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
      >
        <div className="flex flex-col h-full">
          {/* Toggle Button */}
          <button
            className="absolute -right-3 top-16 bg-white dark:bg-gray-800 rounded-lg p-1.5 shadow-md hidden md:block hover:bg-gray-100 dark:hover:bg-gray-700"
            onClick={toggleSidebar}
          >
            <Menu size={20} className="text-gray-600" />
          </button>

          {/* Menu Items */}
          <div className="flex flex-col gap-2 p-4 mt-16">
            {menuItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link key={item.name} href={item.href}>
                  <div
                    className={`flex items-center gap-4 p-3 rounded-lg transition-all duration-200
                      ${isOpen ? "justify-start" : "justify-center"}
                      ${isActive ? item.activeColor : item.bgColor}
                      ${isActive ? 'shadow-sm' : ''}
                    `}
                  >
                    <div className={`${item.iconColor}`}>
                      {item.icon}
                    </div>
                    {isOpen && (
                      <span className={`font-medium ${isActive ? 'text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-300'}`}>
                        {item.name}
                      </span>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Upgrade Button */}
          <div className="mt-auto p-4">
            <Link href="/pricing">
              <Button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-200">
                {isOpen ? "Upgrade Now" : "⭐"}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}