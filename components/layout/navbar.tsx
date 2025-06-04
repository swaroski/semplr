/*
"use client"
import Link from "next/link";
import { Download } from "lucide-react";
import { Button } from "../ui/button";
import { downloadAsPng } from "../../lib/download-utils";
import { HistoryControls } from "../logo-editor/history-controls";

function DownloadButton() {
  const handleDownload = async () => {
    await downloadAsPng('logo-container')
  }

  return (
    <Button 
      variant="outline" 
      className="gap-2 border-primary text-primary hover:bg-primary/10 mr-4" // Added margin-right for space between buttons
      onClick={handleDownload}
    >
      <Download size={16} />
      Download PNG
    </Button>
  )
}

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full border-b border-border/40 bg-primary/90 backdrop-blur supports-[backdrop-filter]:bg-primary/80 z-50">
      <div className="container flex h-12 max-w-screen-2xl items-center">
        <div className="mr-4 flex">
          <Link href="/" className="ml-6 flex items-center space-x-2">
            <span className="font-bold inline-block text-left">Semplr</span>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <nav className="flex items-center space-x-9">
            <HistoryControls />

            <DownloadButton />

            
            

            {/ You can add other buttons here /}
            <Link href="/">
              <Button>Home</Button>
            </Link>

           

            <Link href="/dashboard">
              <Button>Dashboard</Button>
            </Link>
          </nav>
        </div>
      </div>
    </nav>
  )
}
*/

"use client";

import Link from "next/link";
import { Download } from "lucide-react";
import { Button } from "../ui/button";
import { downloadAsPng } from "../../lib/download-utils";
import { HistoryControls } from "../logo-editor/history-controls";
import { useUser } from "@clerk/nextjs"; // Check if the user is authenticated

function DownloadButton() {
  const handleDownload = async () => {
    await downloadAsPng("logo-container");
  };

  return (
    <Button
      variant="outline"
      className="gap-2 border-primary text-primary hover:bg-primary/10 mr-4" // Added margin-right for spacing
      onClick={handleDownload}
    >
      <Download size={16} />
      Download PNG
    </Button>
  );
}

export function Navbar() {
  const { user } = useUser(); // Check if user is authenticated

  return (
    <nav
      className="fixed top-0 left-0 w-full border-b border-border/40
     bg-primary/90 backdrop-blur supports-[backdrop-filter]:bg-primary/80 z-50"
    >
      <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
        {/* Logo Section */}
        <div className="mr-4 flex">
          <Link href="/" className="ml-6 flex items-center space-x-2">
            <span className="font-bold inline-block text-left">Semplr</span>
          </Link>
        </div>

        {/* Navigation Section */}
        <div className="flex items-center space-x-96">
          {/* Left-Aligned Controls */}
          <HistoryControls />
          <DownloadButton />

          {/* Right-Aligned Buttons */}
          <div className="flex space-x-4 ml-auto">
            <Link href="/">
              <Button className="">Home</Button>
            </Link>

            {user && (
              <Link href="/dashboard">
                <Button>Dashboard</Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
