'use client';

import React from 'react';
import { Link } from "react-router-dom";
import { Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative w-full overflow-hidden bg-black text-[#c8b4a0] pt-16 pb-8 border-t border-[#c8b4a0]/10">
      
      {/* Glowing circles */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 left-1/4 h-72 w-72 rounded-full bg-[#c8b4a0]/20 blur-3xl"></div>
        <div className="absolute right-1/4 -bottom-24 h-80 w-80 rounded-full bg-[#6b5545]/20 blur-3xl"></div>
      </div>

      {/* Main Footer Content with a bit closer spacing */}
      <div className="container mx-auto px-8 flex flex-col md:flex-row md:justify-between md:items-center gap-8">

        {/* LEFT SIDE */}
        <div className="flex flex-col items-start">
          
          <Link to="/" className="mb-4 flex items-center gap-2">
            <img
              src="/logo.png"
              alt="Tab Ogaal Logo"
              className="h-16 w-16 object-contain"
            />
            <span className="bg-gradient-to-r from-[#6b5545] to-[#c8b4a0] bg-clip-text text-3xl font-bold text-transparent">
              Tab Ogaal
            </span>
          </Link>

          <p className="max-w-sm text-base">
            Empowering businesses with innovative digital solutions that drive growth and create lasting impact.
          </p>

          {/* Quick Links */}
          <div className="mt-4 flex flex-wrap items-center gap-5 text-sm text-[#c8b4a0]">
            <Link to="/#mission" className="hover:text-white transition">
              Mission &amp; Vision
            </Link>
            <Link to="/contact" className="hover:text-white transition">
              Contact
            </Link>
            <a
              href="mailto:info@tabogaal.com"
              className="inline-flex items-center gap-1.5 hover:text-white transition"
            >
              <Mail className="h-4 w-4" />
              info@tabogaal.com
            </a>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="text-base md:text-right">
          &copy; {new Date().getFullYear()} Tab Ogaal. All rights reserved.
        </div>

      </div>
    </footer>
  );
}
