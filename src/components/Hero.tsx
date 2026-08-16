"use client";

import React from "react";
import Link from "next/link";
import { HeroCanvas } from "@/components/3d/HeroCanvas";
import { Dashboard3DPanel } from "@/components/3d/Dashboard3DPanel";
import { SITE_INFO, STATS_PROOF } from "@/data/siteData";
import { ArrowRight, Sparkles, Play } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-24 flex items-center bg-[#f8f6ff] overflow-hidden">
      {/* Ambient Lavender Mesh Background Glows */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-purple-200/50 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[500px] h-[500px] bg-indigo-100/60 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Copy & Action Calls */}
          <div className="lg:col-span-7 space-y-8 text-left">
            {/* Tagline Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-purple-100/80 border border-purple-300 text-xs font-mono font-bold text-purple-800 shadow-sm">
              <Sparkles className="w-4 h-4 text-purple-600 animate-pulse" />
              <span>Creative Ideas. Smart Strategies. Real Growth.</span>
            </div>

            {/* Main Display Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold font-display tracking-tight text-[#1e1b4b] leading-[1.08]">
              Turning Ideas Into <br />
              <span className="text-gradient">Brands.</span> <br />
              Turning Brands Into <br />
              <span className="text-gradient">Growth.</span>
            </h1>

            {/* Subheadline Paragraph */}
            <p className="text-base sm:text-xl text-[#475569] font-normal leading-relaxed max-w-2xl">
              {SITE_INFO.heroSubhead}
            </p>

            {/* Action CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#contact"
                data-cta="hero-lets-grow"
                className="px-8 py-4 rounded-full bg-gradient-to-r from-purple-700 via-purple-600 to-indigo-600 text-white font-semibold text-base hover:shadow-[0_0_35px_rgba(124,58,237,0.5)] transition-all flex items-center gap-2.5 glow-btn shadow-lg"
              >
                <span>Let's Grow Together</span>
                <ArrowRight className="w-5 h-5" />
              </a>

              <Link
                href="/our-work"
                data-cta="hero-explore-work"
                className="px-7 py-4 rounded-full bg-white text-[#1e1b4b] border border-purple-200 hover:border-purple-400 font-semibold text-base transition-all flex items-center gap-2.5 shadow-sm hover:shadow-md"
              >
                <Play className="w-4 h-4 fill-purple-600 text-purple-600" />
                <span>Explore Our Work</span>
              </Link>
            </div>

            {/* Key Proof Metrics Bar */}
            <div className="pt-8 border-t border-purple-200/60 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {STATS_PROOF.map((stat, idx) => (
                <div key={idx} className="space-y-1">
                  <p className="text-2xl sm:text-3xl font-extrabold font-display text-[#1e1b4b]">{stat.value}</p>
                  <p className="text-xs text-[#64748b] font-medium">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: 3D Crystal Canvas & Telemetry Widget */}
          <div className="lg:col-span-5 relative flex flex-col items-center justify-center">
            {/* 3D Canvas Stage */}
            <div className="w-full h-[320px] sm:h-[400px] relative">
              <HeroCanvas />
            </div>

            {/* Floating 3D Telemetry Dashboard Panel */}
            <div className="w-full -mt-10 relative z-20">
              <Dashboard3DPanel />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
