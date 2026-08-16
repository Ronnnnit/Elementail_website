"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  TrendingUp,
  Palette,
  Code2,
  Search,
  Video,
  Sparkles,
  Terminal,
  Flame,
} from "lucide-react";

export function ServicesBento() {
  const [activeRoas, setActiveRoas] = useState(4.6);

  return (
    <section id="services" className="py-32 relative bg-[#f8f6ff] border-t border-purple-200/50">
      {/* Background Radial Glow */}
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-purple-200/40 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-100 border border-purple-300 text-xs font-mono font-bold text-purple-800">
            <Sparkles className="w-4 h-4 text-purple-600" /> WHAT WE DO
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-display tracking-tight text-[#1e1b4b] leading-tight">
            End-to-End Growth Architecture. <br />
            <span className="text-gradient">6 Core Pillars of Scale.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#475569] font-normal leading-relaxed">
            From initial brand positioning to high-converting ad performance and interactive web platforms, we cover the full digital spectrum.
          </p>
        </div>

        {/* Moonlight White & Lavender Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1: Performance Marketing (Featured 2-Column Card) */}
          <div className="md:col-span-2 lg:col-span-2 glass-panel glass-panel-hover rounded-3xl p-8 border border-purple-200/80 relative overflow-hidden flex flex-col justify-between space-y-8 bg-gradient-to-br from-white via-purple-50/50 to-white shadow-lg">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-purple-100 border border-purple-300 flex items-center justify-center text-purple-700 shadow-sm">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <span className="text-xs px-3.5 py-1 rounded-full bg-purple-100 text-purple-800 font-bold border border-purple-300 font-mono">
                  FEATURED PILLAR
                </span>
              </div>

              <div>
                <p className="text-xs font-mono text-purple-700 uppercase tracking-widest font-bold mb-1">
                  High-ROI Paid Acquisition
                </p>
                <h3 className="text-2xl sm:text-3xl font-extrabold font-display text-[#1e1b4b]">
                  Performance Marketing
                </h3>
              </div>

              <p className="text-sm sm:text-base text-[#475569] font-normal leading-relaxed max-w-xl">
                Meta, Google, and LinkedIn ad campaigns engineered for immediate lead generation, customer acquisition, and predictable ROAS scale.
              </p>

              {/* Interactive ROAS Simulator Widget inside Card */}
              <div className="p-5 rounded-2xl bg-purple-50/70 border border-purple-200 space-y-3">
                <div className="flex justify-between items-center text-xs font-mono text-[#1e1b4b]">
                  <span className="flex items-center gap-1.5 text-purple-700 font-bold">
                    <Flame className="w-4 h-4 text-purple-600" /> Campaign ROAS Multiplier
                  </span>
                  <span className="font-bold text-emerald-700 text-sm">{activeRoas.toFixed(1)}x ROAS</span>
                </div>
                <input
                  type="range"
                  min="2.5"
                  max="8.0"
                  step="0.1"
                  value={activeRoas}
                  onChange={(e) => setActiveRoas(parseFloat(e.target.value))}
                  className="w-full h-2 rounded-lg bg-purple-200 accent-purple-700 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-[#64748b] font-mono font-medium">
                  <span>Meta Ads 75%</span>
                  <span>Google Search 15%</span>
                  <span>Retargeting 10%</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-4 border-t border-purple-100">
              {["Meta Ads", "Google PPC", "Retargeting", "ROAS Scaling"].map((tag, idx) => (
                <span key={idx} className="text-xs px-3 py-1 rounded-full bg-purple-100 text-purple-800 font-semibold border border-purple-200 font-mono">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Card 2: Branding & Creative Design */}
          <div className="glass-panel glass-panel-hover rounded-3xl p-8 border border-purple-200/80 relative overflow-hidden flex flex-col justify-between space-y-6 bg-white/90 shadow-lg">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-100 border border-purple-300 flex items-center justify-center text-purple-700 shadow-sm">
                <Palette className="w-6 h-6" />
              </div>

              <div>
                <p className="text-xs font-mono text-purple-700 uppercase tracking-widest font-bold mb-1">
                  Distinctive Visual Identities
                </p>
                <h3 className="text-2xl font-bold font-display text-[#1e1b4b]">
                  Branding & Design
                </h3>
              </div>

              <p className="text-sm text-[#475569] font-normal leading-relaxed">
                Faceted brand strategies, visual identity systems, logo design, and creative collateral that position you as an industry leader.
              </p>

              {/* Brand Palette Swatch Preview Widget */}
              <div className="p-4 rounded-xl bg-purple-50/60 border border-purple-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-[#7c3aed] border border-white/80 shadow-sm" />
                  <div className="w-6 h-6 rounded-full bg-[#a855f7] border border-white/80 shadow-sm" />
                  <div className="w-6 h-6 rounded-full bg-[#f8f6ff] border border-purple-300 shadow-sm" />
                </div>
                <span className="text-xs font-mono font-bold text-purple-700">#7C3AED • #A855F7</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-4 border-t border-purple-100">
              {["Logo Identity", "Brand Strategy", "Design System"].map((tag, idx) => (
                <span key={idx} className="text-xs px-3 py-1 rounded-full bg-purple-100 text-purple-800 font-semibold border border-purple-200 font-mono">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Card 3: Website Design & Development */}
          <div className="glass-panel glass-panel-hover rounded-3xl p-8 border border-purple-200/80 relative overflow-hidden flex flex-col justify-between space-y-6 bg-white/90 shadow-lg">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-100 border border-purple-300 flex items-center justify-center text-purple-700 shadow-sm">
                <Code2 className="w-6 h-6" />
              </div>

              <div>
                <p className="text-xs font-mono text-purple-700 uppercase tracking-widest font-bold mb-1">
                  High-Converting Web Apps
                </p>
                <h3 className="text-2xl font-bold font-display text-[#1e1b4b]">
                  Website Development
                </h3>
              </div>

              <p className="text-sm text-[#475569] font-normal leading-relaxed">
                Modern Next.js, WebGL graphics, and custom web applications optimized for lightning speed, mobile responsiveness, and high conversions.
              </p>

              {/* IDE Code Snippet Widget */}
              <div className="p-3.5 rounded-xl bg-[#1e1b4b] text-purple-200 border border-purple-300 font-mono text-xs space-y-1 shadow-inner">
                <div className="flex items-center gap-1.5 text-[10px] text-purple-300 mb-1">
                  <Terminal className="w-3.5 h-3.5 text-purple-400" /> next.config.ts
                </div>
                <p className="text-emerald-400">// Next.js 14 + WebGL</p>
                <p>export default {"{ webEngine: 'R3F' }"}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-4 border-t border-purple-100">
              {["Next.js", "React & R3F", "UI/UX Architecture"].map((tag, idx) => (
                <span key={idx} className="text-xs px-3 py-1 rounded-full bg-purple-100 text-purple-800 font-semibold border border-purple-200 font-mono">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Card 4: Search Engine Optimization */}
          <div className="glass-panel glass-panel-hover rounded-3xl p-8 border border-purple-200/80 relative overflow-hidden flex flex-col justify-between space-y-6 bg-white/90 shadow-lg">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-100 border border-purple-300 flex items-center justify-center text-purple-700 shadow-sm">
                <Search className="w-6 h-6" />
              </div>

              <div>
                <p className="text-xs font-mono text-purple-700 uppercase tracking-widest font-bold mb-1">
                  Dominant Organic Visibility
                </p>
                <h3 className="text-2xl font-bold font-display text-[#1e1b4b]">
                  SEO & Search Strategy
                </h3>
              </div>

              <p className="text-sm text-[#475569] font-normal leading-relaxed">
                Technical SEO audits, high-intent keyword strategies, structured data optimization, and content authority that capture top Google rankings.
              </p>

              {/* SERP Rank #1 Widget */}
              <div className="p-3.5 rounded-xl bg-purple-50/60 border border-purple-200 flex items-center justify-between text-xs font-medium">
                <span className="text-[#1e1b4b]">Google Rank #1</span>
                <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-mono font-bold">
                  ▲ +14 Positions
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-4 border-t border-purple-100">
              {["Technical SEO", "Keyword Strategy", "Content Authority"].map((tag, idx) => (
                <span key={idx} className="text-xs px-3 py-1 rounded-full bg-purple-100 text-purple-800 font-semibold border border-purple-200 font-mono">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Card 5: Content Creation & Reels */}
          <div className="glass-panel glass-panel-hover rounded-3xl p-8 border border-purple-200/80 relative overflow-hidden flex flex-col justify-between space-y-6 bg-white/90 shadow-lg">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-100 border border-purple-300 flex items-center justify-center text-purple-700 shadow-sm">
                <Video className="w-6 h-6" />
              </div>

              <div>
                <p className="text-xs font-mono text-purple-700 uppercase tracking-widest font-bold mb-1">
                  Viral Storytelling & Media
                </p>
                <h3 className="text-2xl font-bold font-display text-[#1e1b4b]">
                  Content & Social Reels
                </h3>
              </div>

              <p className="text-sm text-[#475569] font-normal leading-relaxed">
                High-engagement video reels, motion graphic posts, and copy crafted to captivate audiences and build loyal brand communities.
              </p>

              {/* Reel Media Preview Widget */}
              <div className="relative h-20 rounded-xl overflow-hidden border border-purple-200 group/img shadow-sm">
                <Image
                  src="/images/arbor_1.png"
                  alt="Reel Media Preview"
                  fill
                  className="object-cover group-hover/img:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-950/80 via-transparent to-transparent flex items-end p-2">
                  <span className="text-[10px] font-mono text-white font-bold">1.5M VIEWS • REEL</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-4 border-t border-purple-100">
              {["Reel Production", "Viral Campaigns", "Short Video"].map((tag, idx) => (
                <span key={idx} className="text-xs px-3 py-1 rounded-full bg-purple-100 text-purple-800 font-semibold border border-purple-200 font-mono">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
