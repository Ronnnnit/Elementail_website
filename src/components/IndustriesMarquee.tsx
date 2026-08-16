"use client";

import React from "react";
import { INDUSTRIES_SERVED } from "@/data/siteData";
import { Sparkles, Building2, ShoppingBag, GraduationCap, HeartPulse, Dumbbell, Utensils } from "lucide-react";

export function IndustriesMarquee() {
  const icons = [GraduationCap, ShoppingBag, Building2, HeartPulse, Dumbbell, Utensils];

  return (
    <section className="py-20 bg-[#f8f6ff] border-t border-purple-200/50 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-100 border border-purple-300 text-xs font-mono font-bold text-purple-800">
          <Sparkles className="w-4 h-4 text-purple-600" /> INDUSTRIES WE SCALE
        </div>
      </div>

      {/* Infinite Marquee Strip */}
      <div className="relative w-full overflow-hidden flex">
        <div className="animate-marquee flex items-center gap-6">
          {[...INDUSTRIES_SERVED, ...INDUSTRIES_SERVED].map((industry, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <div
                key={idx}
                className="px-6 py-4 rounded-2xl bg-white border border-purple-200 shadow-md flex items-center gap-3 shrink-0"
              >
                <div className="w-10 h-10 rounded-xl bg-purple-100 border border-purple-300 flex items-center justify-center text-purple-700">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold font-display text-[#1e1b4b]">{industry.name}</p>
                  <p className="text-[11px] text-purple-700 font-mono font-semibold">{industry.highlight}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
