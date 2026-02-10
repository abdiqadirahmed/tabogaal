'use client';

import React from 'react';
import { Link } from "react-router-dom";
import { Github, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative w-full overflow-hidden bg-black text-[#c8b4a0] pt-16 pb-8 border-t border-[#c8b4a0]/10">
      {/* Glowing circles */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 left-1/4 h-72 w-72 rounded-full bg-[#c8b4a0]/20 blur-3xl"></div>
        <div className="absolute right-1/4 -bottom-24 h-80 w-80 rounded-full bg-[#6b5545]/20 blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto max-w-6xl px-6 flex flex-col gap-10 md:flex-row md:justify-between">
  {/* Logo & Description */}
  <div className="flex flex-col items-center md:items-start">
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
          <p className="max-w-xs text-center text-base md:text-left">
            Empowering businesses with innovative digital solutions that drive growth and create lasting impact.
          </p>

          {/* Social links */}
          <div className="mt-4 flex gap-4 text-[#c8b4a0]">
            <a href="#" aria-label="Twitter" className="hover:text-white transition">
              <Twitter className="h-5 w-5" />
            </a>
            <a href="#" aria-label="GitHub" className="hover:text-white transition">
              <Github className="h-5 w-5" />
            </a>
            <a href="#" aria-label="LinkedIn" className="hover:text-white transition">
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="grid grid-cols-2 gap-8 text-base md:grid-cols-3">
          <div>
            <h3 className="mb-3 text-base font-semibold uppercase tracking-widest text-[#c8b4a0]">
              Product
            </h3>
            <ul className="space-y-2">
              <li><a href="#features" className="text-[#c8b4a0]/70 hover:text-[#c8b4a0]">Features</a></li>
              <li><a href="#pricing" className="text-[#c8b4a0]/70 hover:text-[#c8b4a0]">Pricing</a></li>
              <li><a href="#" className="text-[#c8b4a0]/70 hover:text-[#c8b4a0]">Integrations</a></li>
              <li><a href="#" className="text-[#c8b4a0]/70 hover:text-[#c8b4a0]">Updates</a></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-base font-semibold uppercase tracking-widest text-[#c8b4a0]">
              Company
            </h3>
            <ul className="space-y-2">
              <li><a href="#about" className="text-[#c8b4a0]/70 hover:text-[#c8b4a0]">About</a></li>
              <li><a href="#" className="text-[#c8b4a0]/70 hover:text-[#c8b4a0]">Careers</a></li>
              <li><a href="#" className="text-[#c8b4a0]/70 hover:text-[#c8b4a0]">Blog</a></li>
              <li><a href="#" className="text-[#c8b4a0]/70 hover:text-[#c8b4a0]">Contact</a></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-base font-semibold uppercase tracking-widest text-[#c8b4a0]">
              Resources
            </h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-[#c8b4a0]/70 hover:text-[#c8b4a0]">Docs</a></li>
              <li><a href="#" className="text-[#c8b4a0]/70 hover:text-[#c8b4a0]">Community</a></li>
              <li><a href="#" className="text-[#c8b4a0]/70 hover:text-[#c8b4a0]">Support</a></li>
              <li><a href="#" className="text-[#c8b4a0]/70 hover:text-[#c8b4a0]">Security</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-12 text-center text-base text-[#c8b4a0]">
        &copy; {new Date().getFullYear()} Tab Ogaal. All rights reserved.
      </div>
    </footer>
  );
}
