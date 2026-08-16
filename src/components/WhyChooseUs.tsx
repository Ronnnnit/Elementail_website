"use client";

import React from "react";
import { Sparkles, Quote, ShieldCheck, Zap, HeartHandshake, Eye } from "lucide-react";

export function WhyChooseUs() {
  const whyUsData = [
    {
      title: "Full-Funnel Ownership",
      description: "From initial impression reel to website conversion and backend retention, we optimize every touchpoint.",
    },
    {
      title: "Data & ROAS Driven",
      description: "No vanity metrics. Every campaign strategy is evaluated against real conversion cost and bottom-line revenue.",
    },
    {
      title: "High-End Visual Standards",
      description: "Modern WebGL architectures, cinematic color grading, and distinctive branding that make your competitors look legacy.",
    },
    {
      title: "Transparent Collaboration",
      description: "Direct access to executive leadership with realtime telemetry dashboards and weekly scale calls.",
    },
  ];

  const icons = [Zap, ShieldCheck, HeartHandshake, Eye];

  return (
    <section id="why-us" className="py-28 relative bg-[#f8f6ff] border-t border-purple-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-100 border border-purple-300 text-xs font-mono font-bold text-purple-800">
            <Sparkles className="w-4 h-4 text-purple-600" /> THE ELEMENTAIL ADVANTAGE
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-[#1e1b4b] leading-tight">
            Why Ambitious Brands <br />
            <span className="text-gradient">Choose Elementail.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#475569] font-normal leading-relaxed">
            We don't just run ads or build sites — we build sustainable digital growth infrastructure.
          </p>
        </div>

        {/* Strengths Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {whyUsData.map((item, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <div
                key={idx}
                className="glass-panel glass-panel-hover rounded-3xl p-8 border border-purple-200/80 space-y-4 bg-white/90 shadow-lg"
              >
                <div className="w-12 h-12 rounded-2xl bg-purple-100 border border-purple-300 flex items-center justify-center text-purple-700 shadow-sm">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold font-display text-[#1e1b4b]">{item.title}</h3>
                <p className="text-sm text-[#475569] font-normal leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>

        {/* Founder Quote Card */}
        <div className="glass-panel rounded-3xl p-8 sm:p-12 border border-purple-200/80 max-w-4xl mx-auto bg-gradient-to-r from-purple-100/80 via-white to-purple-50/80 shadow-xl relative overflow-hidden">
          <Quote className="absolute top-6 right-8 w-24 h-24 text-purple-200/60 pointer-events-none" />
          <div className="space-y-6 relative z-10">
            <p className="text-lg sm:text-xl text-[#1e1b4b] font-medium leading-relaxed italic">
              "Our mission at Elementail is simple: combine world-class visual design with rigorous performance engineering to make our client partners dominate their market."
            </p>
            <div className="flex items-center gap-4 pt-2">
              <div className="w-12 h-12 rounded-full bg-purple-700 text-white font-bold font-display flex items-center justify-center text-lg shadow-md">
                PD
              </div>
              <div>
                <p className="text-base font-bold font-display text-[#1e1b4b]">Priyansh Dixit</p>
                <p className="text-xs text-purple-700 font-mono font-semibold">Founder & Strategic Partner • Pune, India</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
