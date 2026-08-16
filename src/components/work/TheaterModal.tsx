"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { WorkItem } from "@/data/workData";
import { X, Heart, Eye, Share2, Sparkles, ArrowUpRight, Play } from "lucide-react";

interface TheaterModalProps {
  item: WorkItem | null;
  onClose: () => void;
}

export function TheaterModal({ item, onClose }: TheaterModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (item) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-purple-950/40 backdrop-blur-2xl transition-all">
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Container */}
      <div className="relative z-10 w-full max-w-4xl bg-white rounded-3xl border border-purple-200 shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 max-h-[90vh]">
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-purple-100 text-[#1e1b4b] border border-purple-300 flex items-center justify-center hover:bg-purple-700 hover:text-white transition-all shadow-md"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Video / Image Stage */}
        <div className="md:col-span-6 bg-[#f8f6ff] relative flex items-center justify-center p-6 border-b md:border-b-0 md:border-r border-purple-200 min-h-[360px] sm:min-h-[500px]">
          <div className="w-full max-w-[290px] sm:max-w-[340px] rounded-2xl overflow-hidden relative shadow-xl aspect-[9/16] flex flex-col justify-between p-5 border border-purple-300 group">
            {/* High-res Image Background */}
            {item.imageUrl ? (
              <Image src={item.imageUrl} alt={item.title} fill className="object-cover" />
            ) : null}

            <div className="absolute inset-0 bg-gradient-to-t from-purple-950/90 via-purple-950/30 to-black/20" />

            {/* Overlay Top Badges */}
            <div className="relative z-10 flex justify-between items-center">
              <span className="text-xs px-3 py-1 rounded-full bg-white/90 text-purple-900 font-mono border border-purple-200 font-bold shadow-sm">
                {item.category}
              </span>
              <span className="text-[10px] px-2.5 py-0.5 rounded bg-purple-600 text-white font-bold tracking-wider uppercase">
                {item.type}
              </span>
            </div>

            {/* Center Animated Play Icon */}
            <div className="relative z-10 my-auto flex flex-col items-center justify-center gap-2">
              <div className="w-16 h-16 rounded-full bg-purple-600/90 text-white flex items-center justify-center shadow-[0_0_35px_rgba(124,58,237,0.9)] animate-pulse backdrop-blur-md">
                <Play className="w-7 h-7 fill-white ml-1" />
              </div>
              <span className="text-xs font-mono text-white bg-black/50 px-3 py-1 rounded-full border border-white/20">
                Interactive Preview Stage
              </span>
            </div>

            {/* Bottom Overlay Info */}
            <div className="relative z-10 space-y-1">
              <p className="text-base font-bold text-white font-display line-clamp-1">{item.title}</p>
              <p className="text-xs text-purple-200">{item.client}</p>
            </div>
          </div>
        </div>

        {/* Right Info & Caption Side */}
        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6 overflow-y-auto bg-white">
          <div className="space-y-6">
            {/* Header info */}
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-purple-700 to-indigo-600 p-0.5 shadow-sm">
                <div className="w-full h-full bg-[#f8f6ff] rounded-full flex items-center justify-center font-display font-bold text-purple-700">
                  E
                </div>
              </div>
              <div>
                <h4 className="text-base font-bold text-[#1e1b4b] font-display flex items-center gap-2">
                  <span>Elementail Agency</span>
                  <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                </h4>
                <p className="text-xs text-[#64748b]">Client: {item.client}</p>
              </div>
            </div>

            {/* Content Title & Caption */}
            <div>
              <h3 className="text-2xl font-bold font-display text-[#1e1b4b] mb-2">{item.title}</h3>
              <p className="text-sm text-[#475569] leading-relaxed font-normal whitespace-pre-line">
                {item.caption}
              </p>
            </div>

            {/* Engagement Metrics Panel */}
            <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-purple-50/70 border border-purple-200">
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-purple-700 text-xs mb-1 font-mono font-bold">
                  <Eye className="w-3.5 h-3.5" /> Views
                </div>
                <p className="text-base font-bold text-[#1e1b4b] font-display">{item.views}</p>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-purple-700 text-xs mb-1 font-mono font-bold">
                  <Heart className="w-3.5 h-3.5" /> Likes
                </div>
                <p className="text-base font-bold text-[#1e1b4b] font-display">{item.likes}</p>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-purple-700 text-xs mb-1 font-mono font-bold">
                  <Share2 className="w-3.5 h-3.5" /> Shares
                </div>
                <p className="text-base font-bold text-[#1e1b4b] font-display">{item.shares}</p>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {item.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="text-xs px-3 py-1 rounded-full bg-purple-100 text-purple-900 border border-purple-300 font-mono font-semibold"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* CTA Footer */}
          <div className="pt-4 border-t border-purple-100 space-y-3">
            <p className="text-xs text-[#64748b] text-center">Want results like this for your brand?</p>
            <a
              href="/#contact"
              onClick={onClose}
              data-cta="theater-work-with-us"
              className="w-full py-4 rounded-full bg-gradient-to-r from-purple-700 to-indigo-600 text-white font-semibold text-sm flex items-center justify-center gap-2 hover:shadow-[0_0_30px_rgba(124,58,237,0.5)] transition-all glow-btn shadow-md"
            >
              <span>Work With Elementail</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
