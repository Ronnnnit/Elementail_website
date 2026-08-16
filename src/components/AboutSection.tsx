"use client";

import React from "react";
import { Target, Eye, Sparkles, CheckCircle2 } from "lucide-react";

export function AboutSection() {
  return (
    <section id="about" className="py-28 relative bg-[#f8f6ff] border-t border-purple-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-100 border border-purple-300 text-xs font-mono font-bold text-purple-800">
            <Sparkles className="w-4 h-4 text-purple-600" /> ABOUT ELEMENTAIL
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-[#1e1b4b] leading-tight">
            Digital Partner Engineered for <br />
            <span className="text-gradient">Relentless Brand Growth.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#475569] font-normal leading-relaxed">
            Creative Ideas. Smart Strategies. Real Growth.
          </p>
        </div>

        {/* Dual 3D Glass Cards: Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 perspective-1000">
          {/* Mission Card */}
          <div className="glass-panel glass-panel-hover rounded-3xl p-8 sm:p-10 border border-purple-200/70 relative overflow-hidden flex flex-col justify-between space-y-8 bg-white/90 shadow-lg">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-purple-100 border border-purple-300 flex items-center justify-center text-purple-700 shadow-sm">
                  <Target className="w-7 h-7" />
                </div>
                <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-purple-100 text-purple-800 border border-purple-300">
                  PILLAR 01
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold font-display text-[#1e1b4b]">
                Our Mission
              </h3>
              <p className="text-sm sm:text-base text-[#475569] font-normal leading-relaxed">
                To empower ambitious brands with creative ideas, intelligent market strategies, and scalable digital infrastructure that convert audience attention into predictable, measurable revenue.
              </p>
            </div>

            <div className="pt-6 border-t border-purple-100 space-y-3">
              {[
                "Data-Backed Performance Marketing",
                "High-Converting Web Architectures",
                "Long-term Transparent Strategic Partnership",
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 text-sm text-[#1e1b4b] font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Vision Card */}
          <div className="glass-panel glass-panel-hover rounded-3xl p-8 sm:p-10 border border-purple-200/70 relative overflow-hidden flex flex-col justify-between space-y-8 bg-white/90 shadow-lg">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-purple-100 border border-purple-300 flex items-center justify-center text-purple-700 shadow-sm">
                  <Eye className="w-7 h-7" />
                </div>
                <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-purple-100 text-purple-800 border border-purple-300">
                  PILLAR 02
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold font-display text-[#1e1b4b]">
                Our Vision
              </h3>
              <p className="text-sm sm:text-base text-[#475569] font-normal leading-relaxed">
                To redefine digital agency standards by blending high-end aesthetic storytelling with product-minded software tooling and automated performance analytics.
              </p>
            </div>

            <div className="pt-6 border-t border-purple-100 space-y-3">
              {[
                "100% Client Satisfaction & Retention Goal",
                "Integrated Growth Consultation Tooling",
                "Social Content Storytelling Excellence",
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 text-sm text-[#1e1b4b] font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
