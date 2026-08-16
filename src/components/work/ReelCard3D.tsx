"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { WorkItem } from "@/data/workData";
import { Play, Eye, Heart, Share2 } from "lucide-react";

interface ReelCard3DProps {
  item: WorkItem;
  onSelect: (item: WorkItem) => void;
}

export function ReelCard3D({ item, onSelect }: ReelCard3DProps) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        });
      },
      { rootMargin: "150px" }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -14;
    setTilt({ x, y });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setIsHovered(false);
  };

  const isReel = item.type === "reel";

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect(item)}
      data-cta={`reel-card-${item.id}`}
      style={{
        transform: `rotateY(${tilt.x}deg) rotateX(${tilt.y}deg) ${isHovered ? "translateZ(18px) scale(1.02)" : "translateZ(0px) scale(1)"}`,
        transition: "transform 0.15s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease",
      }}
      className={`bg-white rounded-3xl p-4 border border-purple-200 shadow-md relative overflow-hidden cursor-pointer transform-style-3d group flex flex-col justify-between ${
        isReel ? "aspect-[9/16] min-h-[440px]" : "aspect-square min-h-[340px]"
      }`}
    >
      {/* Background Image Layer (IntersectionObserver Lazy Loaded) */}
      {item.imageUrl && isVisible ? (
        <Image
          src={item.imageUrl}
          alt={`${item.title} - ${item.client} ${item.category} campaign showcase`}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-tr from-purple-900 via-indigo-900 to-purple-950 animate-pulse" />
      )}

      {/* Gradient Overlay for Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-purple-950/90 via-purple-950/30 to-black/20 group-hover:from-purple-950/95 transition-opacity" />

      {/* Top Header Row Overlay */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="text-xs px-3 py-1 rounded-full bg-white/90 text-purple-900 font-mono border border-purple-200 font-bold shadow-sm backdrop-blur-md">
          {item.category}
        </span>
        <span className="text-[10px] px-2.5 py-0.5 rounded bg-purple-600 text-white font-bold tracking-wider uppercase shadow-md">
          {item.type}
        </span>
      </div>

      {/* Center Play Button & Hover Indicator */}
      <div className="relative z-10 my-auto flex flex-col items-center justify-center">
        <div
          className={`w-16 h-16 rounded-full bg-purple-600/90 text-white flex items-center justify-center shadow-[0_0_35px_rgba(124,58,237,0.8)] transition-transform duration-300 backdrop-blur-md ${
            isHovered ? "scale-115 bg-purple-600" : "scale-100"
          }`}
        >
          <Play className="w-7 h-7 fill-white ml-1" />
        </div>
        {isHovered && (
          <span className="mt-3 text-xs font-mono text-white bg-purple-950/80 px-3 py-1 rounded-full backdrop-blur-md border border-white/20 animate-pulse">
            Click for Lightbox Theater
          </span>
        )}
      </div>

      {/* Bottom Social Native Overlay Bar */}
      <div className="relative z-10 pt-4 border-t border-white/20 space-y-2">
        <h3 className="text-lg font-bold font-display text-white line-clamp-1 group-hover:text-purple-200 transition-colors">
          {item.title}
        </h3>
        <p className="text-xs text-purple-200 font-light">{item.client}</p>

        {/* View & Like Counter Badges */}
        <div className="flex items-center justify-between pt-1 text-xs font-mono text-white">
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/50 border border-white/20 text-white">
            <Eye className="w-3.5 h-3.5 text-purple-300" /> {item.views}
          </span>
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/50 border border-white/20 text-white">
            <Heart className="w-3.5 h-3.5 text-purple-300" /> {item.likes}
          </span>
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/50 border border-white/20 text-white">
            <Share2 className="w-3.5 h-3.5 text-purple-300" /> {item.shares}
          </span>
        </div>
      </div>
    </div>
  );
}
