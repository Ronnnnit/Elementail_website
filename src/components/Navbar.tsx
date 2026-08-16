"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X, Sparkles, Droplets } from "lucide-react";
import { SITE_INFO } from "@/data/siteData";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-3 sm:top-5 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-6xl transition-all duration-500 ease-out">
      {/* Ambient Color Refraction Mesh Behind Glass Navbar */}
      <div className="absolute -top-10 left-1/4 w-80 h-28 bg-gradient-to-r from-purple-600/35 via-indigo-500/30 to-pink-500/35 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse" />
      <div className="absolute -top-10 right-1/4 w-80 h-28 bg-gradient-to-r from-indigo-500/30 via-purple-500/35 to-violet-600/35 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse" />

      {/* Dynamic Water Droplet Capsule Container */}
      <div
        className={`relative w-full transition-all duration-500 cubic-bezier(0.34,1.56,0.64,1) overflow-hidden ${
          mobileMenuOpen
            ? "rounded-3xl real-water-droplet-scrolled p-5 sm:p-6"
            : scrolled
            ? "real-water-droplet-scrolled rounded-full py-2.5 px-4 sm:px-7 hover:scale-[1.015]"
            : "real-water-droplet rounded-full py-3 px-5 sm:px-8 hover:scale-[1.015]"
        }`}
      >
        {/* Main Island Bar Header (Z-Index above glass specular sheen) */}
        <div className="relative z-10 flex items-center justify-between">
          {/* Left: Brand Logo Mark with Live Pulse Dot */}
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="relative">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-purple-500 to-indigo-600 p-0.5 shadow-[0_0_20px_rgba(124,58,237,0.35)] group-hover:shadow-[0_0_30px_rgba(124,58,237,0.7)] group-hover:scale-105 transition-all duration-300">
                <div className="w-full h-full bg-[#f8f6ff] rounded-[10px] flex items-center justify-center font-display font-black text-lg sm:text-xl text-purple-700">
                  <span>E</span>
                </div>
              </div>
              {/* Dynamic Island Active Pulse Dot */}
              <span className="absolute -bottom-0.5 -right-0.5 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border-2 border-white"></span>
              </span>
            </div>

            <div className="flex flex-col">
              <span className="font-display font-extrabold text-lg sm:text-xl tracking-tight text-[#1e1b4b] group-hover:text-purple-700 transition-colors">
                {SITE_INFO.name}
              </span>
              <span className="text-[10px] font-cursive text-purple-600 tracking-wide -mt-1 font-bold flex items-center gap-1">
                Digital Growth Partner
              </span>
            </div>
          </Link>

          {/* Center: Desktop Dynamic Liquid Glass Nav Pills */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-1.5 px-3 py-1.5 rounded-full bg-white/45 border border-white/80 text-xs sm:text-sm font-semibold text-[#334155] backdrop-blur-md shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.95),inset_0_-1px_2px_rgba(124,58,237,0.12)]">
            <a
              href="#about"
              className="px-3.5 py-1.5 rounded-full hover:bg-white hover:text-purple-700 hover:shadow-sm transition-all duration-200"
            >
              About
            </a>
            <a
              href="#services"
              className="px-3.5 py-1.5 rounded-full hover:bg-white hover:text-purple-700 hover:shadow-sm transition-all duration-200"
            >
              Services
            </a>
            <a
              href="#process"
              className="px-3.5 py-1.5 rounded-full hover:bg-white hover:text-purple-700 hover:shadow-sm transition-all duration-200"
            >
              Process
            </a>
            <Link
              href="/our-work"
              className="px-3.5 py-1.5 rounded-full hover:bg-white hover:text-purple-700 hover:shadow-sm transition-all duration-200 flex items-center gap-1.5"
            >
              <span>Our Work</span>
              <span className="text-[9px] px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 font-mono font-bold border border-purple-300">
                Work Feed
              </span>
            </Link>
            <a
              href="#testimonials"
              className="px-3.5 py-1.5 rounded-full hover:bg-white hover:text-purple-700 hover:shadow-sm transition-all duration-200"
            >
              Results
            </a>
          </nav>

          {/* Right: Action CTA Button */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              data-cta="nav-lets-talk"
              className="px-5 py-2 sm:px-6 sm:py-2.5 rounded-full bg-gradient-to-r from-purple-700 via-purple-600 to-indigo-600 text-white text-xs sm:text-sm font-semibold hover:shadow-[0_0_30px_rgba(124,58,237,0.5)] transition-all duration-300 flex items-center gap-1.5 glow-btn shadow-md hover:scale-105 active:scale-95"
            >
              <span>Let's Talk</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Menu Trigger Button */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-full bg-purple-100/80 text-[#1e1b4b] border border-purple-200/80 hover:bg-purple-200/80 transition-all active:scale-90"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-purple-800" /> : <Menu className="w-5 h-5 text-purple-800" />}
            </button>
          </div>
        </div>

        {/* Dynamic Island Expanded View for Mobile Menu */}
        {mobileMenuOpen && (
          <div className="relative z-10 md:hidden pt-6 mt-4 border-t border-purple-200/60 flex flex-col gap-3 text-base font-semibold">
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-xl hover:bg-purple-100/60 text-[#1e1b4b] hover:text-purple-700 transition-all flex items-center justify-between"
            >
              <span>About Us</span>
              <span className="text-xs text-purple-400 font-mono">01</span>
            </a>
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-xl hover:bg-purple-100/60 text-[#1e1b4b] hover:text-purple-700 transition-all flex items-center justify-between"
            >
              <span>Services & Capabilities</span>
              <span className="text-xs text-purple-400 font-mono">02</span>
            </a>
            <a
              href="#process"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-xl hover:bg-purple-100/60 text-[#1e1b4b] hover:text-purple-700 transition-all flex items-center justify-between"
            >
              <span>Process Roadmap</span>
              <span className="text-xs text-purple-400 font-mono">03</span>
            </a>
            <Link
              href="/our-work"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-xl bg-purple-100/60 text-purple-950 flex items-center justify-between font-bold"
            >
              <div className="flex items-center gap-2">
                <span>Our Work (Reel Showcase)</span>
                <Sparkles className="w-4 h-4 text-purple-600" />
              </div>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-purple-200 text-purple-800">FEED</span>
            </Link>
            <a
              href="#testimonials"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-xl hover:bg-purple-100/60 text-[#1e1b4b] hover:text-purple-700 transition-all flex items-center justify-between"
            >
              <span>Client Results</span>
              <span className="text-xs text-purple-400 font-mono">04</span>
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 text-center py-3.5 rounded-2xl bg-gradient-to-r from-purple-700 via-purple-600 to-indigo-600 text-white font-bold shadow-lg flex items-center justify-center gap-2 glow-btn"
            >
              <span>Let's Talk Growth</span>
              <ArrowUpRight className="w-5 h-5" />
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
