"use client";

import React, { useState, useEffect, useRef } from "react";
import { PROCESS_STEPS } from "@/data/siteData";
import {
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Search,
  LineChart,
  GitBranch,
  Layers,
  Rocket,
  TrendingUp,
} from "lucide-react";

export function ProcessTimeline() {
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      if (rect.top <= windowHeight * 0.6 && rect.bottom >= windowHeight * 0.4) {
        const totalHeight = rect.height;
        const currentScroll = windowHeight * 0.6 - rect.top;
        const progress = Math.max(0, Math.min(1, currentScroll / totalHeight));
        const stepIndex = Math.min(PROCESS_STEPS.length - 1, Math.floor(progress * PROCESS_STEPS.length));
        setActiveStep(stepIndex);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const stepIcons = [Search, LineChart, GitBranch, Layers, Rocket, TrendingUp];

  return (
    <section
      ref={sectionRef}
      id="process"
      className="py-32 relative bg-[#f8f6ff] border-t border-purple-200/50"
    >
      {/* Background Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-purple-200/40 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-100 border border-purple-300 text-xs font-mono font-bold text-purple-800">
            <Sparkles className="w-4 h-4 text-purple-600" /> OUR METHODOLOGY
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-display tracking-tight text-[#1e1b4b] leading-tight">
            From Initial Spark to Market Dominance. <br />
            <span className="text-gradient">The 6-Step Growth Process.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#475569] font-normal leading-relaxed">
            Every client journey follows our battle-tested 6-phase growth methodology designed for predictable ROI. Scroll down to experience each stage.
          </p>
        </div>

        {/* Step Navigation Bar / Linked Progress Path */}
        <div className="relative mb-16">
          {/* Progress Connecting Line */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-purple-200 -translate-y-1/2 z-0 rounded-full">
            <div
              className="h-full bg-gradient-to-r from-purple-700 via-purple-600 to-indigo-600 rounded-full transition-all duration-500 shadow-sm"
              style={{ width: `${((activeStep + 1) / PROCESS_STEPS.length) * 100}%` }}
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 relative z-10">
            {PROCESS_STEPS.map((step, idx) => {
              const isActive = idx === activeStep;
              const isPast = idx < activeStep;
              const StepIcon = stepIcons[idx];

              return (
                <button
                  key={step.number}
                  onClick={() => setActiveStep(idx)}
                  className={`p-4 rounded-2xl flex flex-col items-center text-center transition-all duration-500 ${
                    isActive
                      ? "bg-purple-700 text-white shadow-[0_10px_30px_rgba(124,58,237,0.4)] scale-105 border border-purple-500"
                      : isPast
                      ? "bg-white text-purple-800 border border-purple-300 font-semibold"
                      : "bg-white/80 text-[#64748b] border border-purple-200 hover:border-purple-400"
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center mb-2 transition-colors ${
                      isActive ? "bg-white/20 text-white" : "bg-purple-100 text-purple-700"
                    }`}
                  >
                    <StepIcon className="w-5 h-5" />
                  </div>
                  <span className={`text-[10px] font-mono font-bold uppercase tracking-wider mb-0.5 ${isActive ? "text-white" : "text-purple-700"}`}>
                    PHASE {step.number}
                  </span>
                  <span className="text-xs sm:text-sm font-bold font-display line-clamp-1">{step.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Step Details Panel & Graphic Preview Stage */}
        <div className="glass-panel glass-panel-hover rounded-3xl p-8 sm:p-12 border border-purple-200/80 max-w-5xl mx-auto shadow-xl relative overflow-hidden transition-all duration-500 bg-white/95">
          <div className="absolute -top-16 -right-16 w-60 h-60 bg-purple-100 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
            {/* Left Content Column */}
            <div className="md:col-span-7 space-y-6">
              <div className="flex items-center gap-4">
                <span className="text-5xl sm:text-6xl font-extrabold font-mono text-purple-700">
                  {PROCESS_STEPS[activeStep].number}
                </span>
                <div>
                  <span className="text-xs font-mono text-purple-700 uppercase tracking-widest block font-bold">
                    {PROCESS_STEPS[activeStep].subtitle}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold font-display text-[#1e1b4b]">
                    {PROCESS_STEPS[activeStep].title} Phase
                  </h3>
                </div>
              </div>

              <p className="text-base text-[#475569] font-normal leading-relaxed">
                {PROCESS_STEPS[activeStep].description}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3 text-sm">
                <div className="flex items-center gap-2 text-emerald-800 font-mono text-xs bg-emerald-100 px-3 py-1.5 rounded-full border border-emerald-300 font-bold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  <span>Key Deliverable:</span>
                </div>
                <span className="px-4 py-1.5 rounded-full bg-purple-100 border border-purple-300 font-bold text-purple-900 text-xs font-mono">
                  {PROCESS_STEPS[activeStep].deliverable}
                </span>
              </div>
            </div>

            {/* Right Graphic Preview Widget Stage */}
            <div className="md:col-span-5 flex flex-col items-center justify-center p-6 rounded-2xl bg-purple-50/70 border border-purple-200 space-y-4 text-center relative overflow-hidden">
              <div className="w-16 h-16 rounded-2xl bg-purple-100 border border-purple-300 flex items-center justify-center text-purple-700 shadow-md">
                {React.createElement(stepIcons[activeStep], { className: "w-8 h-8 text-purple-700" })}
              </div>

              <div className="space-y-1">
                <p className="text-xs font-mono text-purple-700 uppercase font-bold">
                  Phase {activeStep + 1} Interactive Stage
                </p>
                <p className="text-lg font-bold font-display text-[#1e1b4b]">
                  {PROCESS_STEPS[activeStep].title} Milestone
                </p>
              </div>

              <button
                onClick={() => setActiveStep((prev) => (prev + 1) % PROCESS_STEPS.length)}
                className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-purple-700 to-indigo-700 text-white font-semibold text-xs flex items-center justify-center gap-2 hover:shadow-[0_0_25px_rgba(124,58,237,0.5)] transition-all glow-btn shadow-md"
              >
                <span>Advance to Step {((activeStep + 1) % PROCESS_STEPS.length) + 1}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-1 text-[11px] font-mono text-[#64748b]">
                <span>Scroll to auto-advance</span>
                <span>•</span>
                <span>Step {activeStep + 1} of {PROCESS_STEPS.length}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
