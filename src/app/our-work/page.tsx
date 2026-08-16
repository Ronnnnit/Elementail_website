"use client";

import React, { useState } from "react";
import Link from "next/link";
import { WORK_ITEMS, WorkItem } from "@/data/workData";
import { ReelCard3D } from "@/components/work/ReelCard3D";
import { TheaterModal } from "@/components/work/TheaterModal";
import {
  Sparkles,
  ArrowLeft,
  Filter,
  Grid,
  Video,
  LayoutGrid,
  CheckCircle2,
  Share2,
} from "lucide-react";

export default function OurWorkPage() {
  const [activeTab, setActiveTab] = useState<"all" | "reel" | "post">("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);

  const categories = ["All", "Education", "Hospitality", "Retail", "Branding", "Fitness"];

  const filteredItems = WORK_ITEMS.filter((item) => {
    const matchesTab = activeTab === "all" || item.type === activeTab;
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    return matchesTab && matchesCategory;
  });

  return (
    <main className="min-h-screen bg-[#f8f6ff] text-[#1e1b4b] relative overflow-hidden pb-24 font-sans">
      {/* Header Banner Navbar */}
      <header className="sticky top-0 z-40 bg-[#f8f6ff]/90 backdrop-blur-xl border-b border-purple-200/80 py-4 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2 text-xs font-mono font-bold text-purple-700 hover:text-purple-900 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-700 to-indigo-600 p-0.5 shadow-sm">
              <div className="w-full h-full bg-[#f8f6ff] rounded-[6px] flex items-center justify-center font-display font-black text-xs text-purple-700">
                E
              </div>
            </div>
            <span className="font-display font-bold text-base text-[#1e1b4b]">
              Elementail Showcase
            </span>
          </div>

          <a
            href="/#contact"
            className="px-4 py-2 rounded-full bg-gradient-to-r from-purple-700 to-indigo-600 text-white text-xs font-semibold hover:shadow-md transition-all"
          >
            Start Project ↗
          </a>
        </div>
      </header>

      {/* Agency Social Profile Header Card */}
      <section className="pt-10 pb-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-3xl p-8 sm:p-12 border border-purple-200/80 shadow-xl bg-white/95 relative overflow-hidden space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              {/* Profile Avatar */}
              <div className="relative">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-tr from-purple-700 via-purple-600 to-indigo-600 p-1 shadow-md">
                  <div className="w-full h-full bg-[#f8f6ff] rounded-full flex items-center justify-center font-display font-extrabold text-3xl sm:text-4xl text-purple-700">
                    E
                  </div>
                </div>
                <div className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-purple-700 text-white flex items-center justify-center border-2 border-white shadow-sm">
                  <Sparkles className="w-3 h-3" />
                </div>
              </div>

              {/* Profile Details */}
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-[#1e1b4b]">
                    elementail.official
                  </h1>
                  <span className="px-2.5 py-0.5 rounded-full bg-purple-100 border border-purple-300 text-[10px] font-mono font-bold text-purple-800 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-purple-600" /> Verified Agency
                  </span>
                </div>
                <p className="text-xs font-cursive text-purple-700 font-bold text-base">Your Digital Growth Partner</p>
                <p className="text-xs sm:text-sm text-[#475569] max-w-xl font-normal pt-1">
                  High-converting viral reels, motion graphics, and campaign assets created for industry leaders in Education, Hospitality, Retail, and Fitness.
                </p>
              </div>
            </div>

            {/* Profile Statistics Bar */}
            <div className="grid grid-cols-4 gap-4 p-4 rounded-2xl bg-purple-50/70 border border-purple-200 text-center">
              <div>
                <p className="text-base sm:text-lg font-bold font-display text-[#1e1b4b]">10+</p>
                <p className="text-[10px] font-mono text-purple-700 font-bold">Clients</p>
              </div>
              <div>
                <p className="text-base sm:text-lg font-bold font-display text-[#1e1b4b]">35+</p>
                <p className="text-[10px] font-mono text-purple-700 font-bold">Projects</p>
              </div>
              <div>
                <p className="text-base sm:text-lg font-bold font-display text-[#1e1b4b]">4.6M+</p>
                <p className="text-[10px] font-mono text-purple-700 font-bold">Total Views</p>
              </div>
              <div>
                <p className="text-base sm:text-lg font-bold font-display text-[#1e1b4b]">100%</p>
                <p className="text-[10px] font-mono text-purple-700 font-bold">Satisfaction</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Tab Controller & Category Filters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-purple-200">
          {/* Format Tabs Switcher */}
          <div className="flex items-center gap-2 p-1.5 rounded-full bg-white border border-purple-200 shadow-sm">
            <button
              onClick={() => setActiveTab("all")}
              className={`px-5 py-2 rounded-full text-xs font-mono font-bold transition-all flex items-center gap-2 ${
                activeTab === "all"
                  ? "bg-purple-700 text-white shadow-md"
                  : "text-[#64748b] hover:text-[#1e1b4b]"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>All Work ({WORK_ITEMS.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("reel")}
              className={`px-5 py-2 rounded-full text-xs font-mono font-bold transition-all flex items-center gap-2 ${
                activeTab === "reel"
                  ? "bg-purple-700 text-white shadow-md"
                  : "text-[#64748b] hover:text-[#1e1b4b]"
              }`}
            >
              <Video className="w-3.5 h-3.5" />
              <span>Reels (9:16)</span>
            </button>

            <button
              onClick={() => setActiveTab("post")}
              className={`px-5 py-2 rounded-full text-xs font-mono font-bold transition-all flex items-center gap-2 ${
                activeTab === "post"
                  ? "bg-purple-700 text-white shadow-md"
                  : "text-[#64748b] hover:text-[#1e1b4b]"
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
              <span>Posts (1:1)</span>
            </button>
          </div>

          {/* Industry Niche Filter Chips */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
            <Filter className="w-4 h-4 text-purple-700 shrink-0 mr-1" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-mono font-semibold transition-all shrink-0 border ${
                  selectedCategory === cat
                    ? "bg-purple-100 text-purple-900 border-purple-400 shadow-sm"
                    : "bg-white text-[#64748b] border-purple-200 hover:border-purple-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3D Showcase Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 perspective-1000">
          {filteredItems.map((item) => (
            <ReelCard3D key={item.id} item={item} onSelect={setSelectedWork} />
          ))}
        </div>
      </section>

      {/* Fullscreen Theater Lightbox Modal */}
      <TheaterModal item={selectedWork} onClose={() => setSelectedWork(null)} />
    </main>
  );
}
