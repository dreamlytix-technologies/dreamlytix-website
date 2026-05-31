"use client";

import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#030712] border-t border-gray-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-1 sm:grid-cols-3 items-center gap-6">
        {/* Left: Logo + tagline */}
        <Link
          href="/"
          className="flex items-center -ml-3 justify-self-center sm:justify-self-start"
        >
          <Image
            src="/images/hero-logo.png"
            alt="Dreamlytix Logo"
            width={72}
            height={64}
            className="-mr-3"
          />
          <div className="flex flex-col leading-tight">
            <div className="text-xl sm:text-2xl font-bold">
              <span className="text-white">Dream</span>
              <span className="gradient-text-primary">lytix</span>
            </div>
            <span className="text-xs text-center text-gray-500 tracking-wide">
              You Dream, We Build.
            </span>
          </div>
        </Link>

        {/* Center: Legal links */}
        <div className="flex items-center gap-3 text-xs text-gray-600 justify-self-center">
          <Link
            href="/privacy-policy"
            className="hover:text-white transition-colors"
          >
            Privacy Policy
          </Link>
          <span className="text-gray-800" aria-hidden="true">
            ·
          </span>
          <Link
            href="/terms-and-conditions"
            className="hover:text-white transition-colors"
          >
            Terms & Conditions
          </Link>
        </div>

        {/* Right: Available indicator + copyright */}
        <div className="flex flex-col items-center sm:items-end gap-1.5 justify-self-center sm:justify-self-end">
          <div className="flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-gray-600 text-xs">
              Available for projects
            </span>
          </div>
          <span className="text-gray-600 text-xs">
            © {currentYear} Dreamlytix. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
