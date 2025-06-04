/*
"use client";
import { Button } from '../../components/ui/button'
import { UserButton, useUser } from '@clerk/nextjs';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

function Header() {
  const { user, isSignedIn } = useUser();

  return (
    <div className="px-9 lg:px-32 xl:px-48 2xl:px-20 p-0 flex justify-between
        items-center shadow-lg fixed top-0 left-0 right-0 z-50 bg-slate-100">
      <Link href={'/'}>
        <Image 
          src={'/logo.png'} 
          alt='logo' 
          width={75} 
          height={75} 
          className="rounded-md" // Add this class to make the logo rounded
        />
      </Link>

      <div className="flex-1 flex justify-center gap-6">
        {/ Centered Link buttons /}
        <Link href="/logo-pro" className="text-gray-600 hover:text-gray-900 font-semibold text-xl">IconPro</Link>
        <Link href="/faqs" className="text-gray-600 hover:text-gray-900 font-semibold text-xl">FAQs</Link>
        <Link href="/blog" className="text-gray-600 hover:text-gray-900 font-semibold text-xl">Blog</Link>
        <Link href="/about-us" className="text-gray-600 hover:text-gray-900 font-semibold text-xl">About Us</Link>
      </div>

      <div className="flex gap-3 items-center">
        {/ Login button at the extreme right /}
        {user ? (
          <Link href={'/dashboard'}>
            <Button className="bg-primary text-white">Dashboard</Button>
          </Link>
        ) : (
          <Link href={'/sign-in'}>
          <Button className="bg-primary text-white">Login</Button>
          </Link>
        )}

        {
        / UserButton to display user profile /}
        <UserButton />
      </div>
    </div>
  );
}

export default Header;

*/




/*
"use client";

import { Button } from "../../components/ui/button";
import { UserButton, useUser, isLoaded } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { usePathname } from "next/navigation"; // Import to get the current route

function Header() {
  const { user , isSignedIn, isLoaded} = useUser();
  console.log('isSignedIn:', isSignedIn, 'user:', user);
  const pathname = usePathname(); // Get the current route

  // If Clerk is not yet loaded, you can return null or a loading indicator.
  if (!isLoaded) {
    return null; // Or: return <div>Loading...</div>;
  }

  // Hide the header on specific pages
  if (pathname === "/logo-pro") {
    return null;
  }

  return (
    <div
      className="navbar px-12 lg:px-32 xl:px-48 2xl:px-20 p-0 flex justify-between
        items-center shadow-lg fixed top-0 left-0 right-0 z-50 bg-white"
    >
      <Link href={"/"}>
        <Image
          src={"/logo.png"}
          alt="Semplr logo"
          width={200}
          height={500}
          className="rounded-md" // Add this class to make the logo rounded
        />
      </Link>

      <div className="flex-1 flex justify-center gap-6">
        {/ Centered Link buttons /}
        <Link
          href="/logo-pro"
          className="text-gray-600 hover:text-gray-900 font-semibold text-sm"
        >
          IconPro
        </Link>
        
        
       

        <Link
          href="/pricing"
          className="text-gray-600 hover:text-gray-900 font-semibold text-sm"
        >
          Pricing
        </Link>
        <Link
          href="/blog"
          className="text-gray-600 hover:text-gray-900 font-semibold text-sm"
        >
          Blog
        </Link>
        <Link
          href="/about-us"
          className="text-gray-600 hover:text-gray-900 font-semibold text-sm"
        >
          About Us
        </Link>
      </div>

      <div className="flex gap-3 items-center">
        {/ Login button at the extreme right /}
        {user ? (
          <Link href={"/dashboard"}>
            <Button className="bg-primary text-white">Dashboard</Button>
          </Link>
        ) : (
          <Link href={"/sign-in"}>
            <Button className="bg-primary text-white">Login</Button>
          </Link>
        )}

        {/ UserButton to display user profile /}
        <UserButton />
      </div>
    </div>
  );
}

export default Header;
*/

"use client";

import { Button } from "../../components/ui/button";
import { UserButton, useUser } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { usePathname } from "next/navigation";

function Header() {
  const { user, isSignedIn, isLoaded } = useUser();
  const pathname = usePathname(); // Get the current route

  // If Clerk is not yet loaded, return null or a loading indicator.
  if (!isLoaded) {
    return null; // Or return <div>Loading...</div>;
  }

  // Hide the header on specific pages
  if (pathname === "/logo-pro") {
    return null;
  }

  return (
    <header className="navbar px-12 lg:px-32 xl:px-48 2xl:px-20 p-0 flex justify-between items-center shadow-lg fixed top-0 left-0 right-0 z-50 bg-white">
      <div className="flex items-center">
        <Link href="/" className="flex items-center">
          <Image
            src="/logo.png"
            alt="Semplr logo"
            width={200}
            height={500}
            className="rounded-md"
            style={{ height:"4rem", width:"auto" }}
          />
          <span className="sr-only">Semplr</span>
        </Link>
      </div>

      <nav aria-label="Primary Navigation" className="flex-1 flex justify-center gap-6">
        <Link href="/logo-pro" className="text-gray-600 hover:text-gray-900 font-semibold text-sm">
          IconPro
        </Link>
        <Link href="/pricing" className="text-gray-600 hover:text-gray-900 font-semibold text-sm">
          Pricing
        </Link>
        <Link href="/blog" className="text-gray-600 hover:text-gray-900 font-semibold text-sm">
          Blog
        </Link>
        <Link href="/about-us" className="text-gray-600 hover:text-gray-900 font-semibold text-sm">
          About Us
        </Link>
      </nav>

      <div className="flex gap-3 items-center">
        {user ? (
          <Link href="/dashboard">
            <Button className="bg-primary text-white">Dashboard</Button>
          </Link>
        ) : (
          <Link href="/sign-in">
            <Button className="bg-primary text-white">Login</Button>
          </Link>
        )}
        <UserButton />
      </div>
    </header>
  );
}

export default Header;
