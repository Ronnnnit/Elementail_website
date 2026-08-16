"use client";

import React from "react";
import Link from "next/link";
import { SITE_INFO } from "@/data/siteData";
import { ArrowUp, Sparkles } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#f3effe] text-[#1e1b4b] border-t border-purple-200/80 py-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start justify-between">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-purple-500 to-indigo-600 p-0.5 shadow-md">
                <div className="w-full h-full bg-[#f8f6ff] rounded-[10px] flex items-center justify-center font-display font-black text-xl text-purple-700">
                  <span>E</span>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl tracking-tight text-[#1e1b4b]">
                  {SITE_INFO.name}
                </span>
                <span className="text-[10px] font-cursive text-purple-700 tracking-wide -mt-1 font-bold">
                  Digital Growth Partner
                </span>
              </div>
            </Link>

            <p className="text-sm text-[#475569] font-normal leading-relaxed max-w-sm">
              Creative Ideas. Smart Strategies. Real Growth. Transforming ambitious companies into market leaders.
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-3 space-y-3 text-sm">
            <p className="font-mono font-bold text-xs uppercase tracking-widest text-purple-800">Navigation</p>
            <ul className="space-y-2 text-[#475569] font-medium">
              <li><a href="#about" className="hover:text-purple-700">About Elementail</a></li>
              <li><a href="#services" className="hover:text-purple-700">6 Core Pillars</a></li>
              <li><a href="#process" className="hover:text-purple-700">Methodology</a></li>
              <li><Link href="/our-work" className="hover:text-purple-700 flex items-center gap-1">Our Work <Sparkles className="w-3 h-3 text-purple-600" /></Link></li>
              <li><a href="#contact" className="hover:text-purple-700">Contact Us</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4 space-y-3 text-sm">
            <p className="font-mono font-bold text-xs uppercase tracking-widest text-purple-800">Reach Us</p>
            <p className="text-[#475569]">Email: <span className="font-bold text-[#1e1b4b]">{SITE_INFO.email}</span></p>
            <p className="text-[#475569]">Phone: <span className="font-bold text-[#1e1b4b]">{SITE_INFO.phone}</span></p>
            <p className="text-[#475569]">Location: <span className="font-bold text-[#1e1b4b]">{SITE_INFO.location}</span></p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-purple-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#64748b]">
          <p>© {new Date().getFullYear()} Elementail Digital Growth Partner. All rights reserved.</p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-purple-700 font-bold hover:text-purple-900 transition-colors"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
