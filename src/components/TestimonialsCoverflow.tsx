"use client";

import React, { useState } from "react";
import { TESTIMONIALS } from "@/data/siteData";
import { Sparkles, Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

export function TestimonialsCoverflow() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section id="testimonials" className="py-32 bg-[#f8f6ff] relative overflow-hidden border-t border-purple-200/50">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-purple-200/40 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-100 border border-purple-300 text-xs font-mono font-bold text-purple-800">
            <Sparkles className="w-4 h-4 text-purple-600" /> CLIENT PROOF & RESULTS
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-display tracking-tight text-[#1e1b4b] leading-tight">
            Loved by Founders. <br />
            <span className="text-gradient">Validated by Growth.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#475569] font-normal leading-relaxed">
            Real feedback from enterprise partners who scaled their revenue with Elementail.
          </p>
        </div>

        {/* Testimonial Coverflow Display Card */}
        <div className="max-w-4xl mx-auto relative">
          <div className="glass-panel rounded-3xl p-8 sm:p-14 border border-purple-200/80 shadow-xl bg-white/95 relative overflow-hidden space-y-8">
            <Quote className="absolute top-8 right-10 w-24 h-24 text-purple-100/80 pointer-events-none" />

            {/* Stars */}
            <div className="flex items-center gap-1.5">
              {[...Array(current.rating)].map((_, idx) => (
                <Star key={idx} className="w-5 h-5 fill-amber-400 text-amber-400" />
              ))}
            </div>

            {/* Quote Body */}
            <p className="text-lg sm:text-2xl font-medium text-[#1e1b4b] leading-relaxed font-display">
              "{current.quote}"
            </p>

            {/* Author & Metric Badge */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-purple-100">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-purple-700 text-white font-bold font-display flex items-center justify-center text-lg shadow-md">
                  {current.clientName.charAt(0)}
                </div>
                <div>
                  <h4 className="text-base font-bold font-display text-[#1e1b4b]">{current.clientName}</h4>
                  <p className="text-xs text-purple-700 font-mono font-semibold">{current.authorTitle} • {current.company}</p>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-100 border border-purple-300 text-xs font-mono font-bold text-purple-900 shadow-sm">
                <span>Highlight Metric:</span>
                <span className="text-purple-700 font-extrabold">{current.resultMetric}</span>
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={handlePrev}
              aria-label="Previous Testimonial"
              className="w-12 h-12 rounded-full bg-white text-[#1e1b4b] border border-purple-200 flex items-center justify-center hover:bg-purple-100 hover:border-purple-400 transition-all shadow-md"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <span className="text-xs font-mono font-bold text-purple-800 px-3">
              {currentIndex + 1} / {TESTIMONIALS.length}
            </span>
            <button
              onClick={handleNext}
              aria-label="Next Testimonial"
              className="w-12 h-12 rounded-full bg-white text-[#1e1b4b] border border-purple-200 flex items-center justify-center hover:bg-purple-100 hover:border-purple-400 transition-all shadow-md"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
