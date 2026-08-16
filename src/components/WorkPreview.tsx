"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { WORK_ITEMS } from "@/data/workData";
import { Play, Eye, Heart, Sparkles, ArrowRight } from "lucide-react";

export function WorkPreview() {
  const previewItems = WORK_ITEMS.filter((item) => item.type === "reel").slice(0, 4);

  return (
    <section id="work-preview" className="py-32 bg-[#f8f6ff] relative overflow-hidden border-t border-purple-200/50">
      {/* Background Lighting */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-purple-200/40 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-100 border border-purple-300 text-xs font-mono font-bold text-purple-800">
              <Sparkles className="w-4 h-4 text-purple-600" /> CREATIVE WORK PREVIEW
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-display tracking-tight text-[#1e1b4b] leading-tight">
              Viral Stories. Real Impact. <br />
              <span className="text-gradient">Content Showcase.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#475569] font-normal leading-relaxed">
              A quick teaser of our high-performing reels & brand campaigns. Click below to experience our interactive social wall.
            </p>
          </div>

          <div>
            <Link
              href="/our-work"
              data-cta="preview-explore-work"
              className="px-8 py-4 rounded-full bg-gradient-to-r from-purple-700 via-purple-600 to-indigo-600 text-white font-semibold text-sm hover:shadow-[0_0_35px_rgba(124,58,237,0.5)] transition-all inline-flex items-center gap-2.5 glow-btn shadow-lg"
            >
              <span>Explore All Work</span>
              <ArrowRight className="w-4.5 h-4.5" />
            </Link>
          </div>
        </div>

        {/* Reel Preview Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 perspective-1000">
          {previewItems.map((item) => (
            <Link
              key={item.id}
              href="/our-work"
              data-cta={`preview-card-${item.id}`}
              className="group bg-white rounded-3xl p-5 border border-purple-200 relative overflow-hidden transition-all duration-500 hover:scale-[1.03] hover:border-purple-400 hover:shadow-xl shadow-md flex flex-col justify-between min-h-[420px]"
            >
              {/* Background Real Generated Photography Image */}
              {item.imageUrl ? (
                <Image
                  src={item.imageUrl}
                  alt={`${item.title} - ${item.client} ${item.category} campaign asset`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              ) : null}

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-purple-950/90 via-purple-950/30 to-black/20 group-hover:from-purple-950/95 transition-opacity" />

              {/* Top Badge */}
              <div className="relative z-10 flex justify-between items-center">
                <span className="text-xs px-3 py-1 rounded-full bg-white/90 text-purple-900 font-mono border border-purple-200 font-bold shadow-sm">
                  {item.category}
                </span>
                {item.thumbnailBadge && (
                  <span className="text-[10px] px-2 py-0.5 rounded bg-purple-600 text-white font-bold tracking-wider uppercase shadow-md">
                    {item.thumbnailBadge}
                  </span>
                )}
              </div>

              {/* Center Play Icon */}
              <div className="relative z-10 my-auto flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-purple-600/90 text-white flex items-center justify-center shadow-[0_0_35px_rgba(124,58,237,0.8)] group-hover:scale-110 transition-transform backdrop-blur-md">
                  <Play className="w-7 h-7 fill-white ml-0.5" />
                </div>
              </div>

              {/* Bottom Details Overlay */}
              <div className="relative z-10 pt-4 border-t border-white/20 space-y-2">
                <h3 className="text-base font-bold font-display text-white line-clamp-1 group-hover:text-purple-200 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-purple-200 font-light">{item.client}</p>

                <div className="flex items-center justify-between pt-2 text-xs font-mono text-white">
                  <span className="flex items-center gap-1.5 text-purple-200">
                    <Eye className="w-3.5 h-3.5 text-purple-300" /> {item.views} views
                  </span>
                  <span className="flex items-center gap-1.5 text-purple-200">
                    <Heart className="w-3.5 h-3.5 text-purple-300" /> {item.likes}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
