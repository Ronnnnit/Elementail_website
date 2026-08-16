"use client";

import React from "react";
import { DASHBOARD_METRICS } from "@/data/siteData";
import { TrendingUp, Users, Eye, Zap, ArrowUpRight, Activity } from "lucide-react";

export function Dashboard3DPanel() {
  return (
    <div className="w-full max-w-lg bg-white/90 backdrop-blur-2xl rounded-2xl p-6 border border-purple-200/80 shadow-[0_20px_50px_rgba(124,58,237,0.12)] relative overflow-hidden group transition-all duration-500 hover:border-purple-400 hover:shadow-[0_25px_60px_rgba(124,58,237,0.2)]">
      {/* Background ambient radial glow */}
      <div className="absolute -top-24 -right-24 w-60 h-60 bg-purple-100 rounded-full blur-3xl pointer-events-none group-hover:bg-purple-200/50 transition-all duration-700" />
      <div className="absolute -bottom-24 -left-24 w-60 h-60 bg-indigo-100/50 rounded-full blur-3xl pointer-events-none" />

      {/* Header bar */}
      <div className="flex items-center justify-between pb-4 mb-5 border-b border-purple-100">
        <div className="flex items-center gap-2.5">
          <div className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </div>
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-purple-700">
            BRAND ENGINE TELEMETRY
          </span>
        </div>
        <span className="text-[11px] px-2.5 py-1 rounded-full bg-purple-50 text-purple-800 border border-purple-200 flex items-center gap-1 font-mono font-semibold">
          <Activity className="w-3 h-3 text-emerald-600" /> Realtime Sync
        </span>
      </div>

      {/* Grid of Key Metrics */}
      <div className="grid grid-cols-2 gap-3.5 mb-5">
        {/* Visitors */}
        <div className="p-4 rounded-xl bg-purple-50/50 border border-purple-100 hover:border-purple-300 transition-all space-y-1 relative overflow-hidden group/item">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#64748b] flex items-center gap-1.5 font-medium">
              <Users className="w-3.5 h-3.5 text-purple-600" /> Visitors
            </span>
            <span className="text-[11px] text-emerald-700 font-bold flex items-center bg-emerald-100 px-1.5 py-0.5 rounded font-mono">
              <ArrowUpRight className="w-3 h-3" /> {DASHBOARD_METRICS.visitorsGrowth}
            </span>
          </div>
          <p className="text-2xl font-extrabold font-display text-[#1e1b4b]">{DASHBOARD_METRICS.visitors}</p>
          <svg className="w-full h-6 pt-1 text-purple-400" viewBox="0 0 100 25" fill="none">
            <path d="M0 20 Q 25 15, 50 10 T 100 2" stroke="currentColor" strokeWidth="2" fill="none" />
          </svg>
        </div>

        {/* Impressions */}
        <div className="p-4 rounded-xl bg-purple-50/50 border border-purple-100 hover:border-purple-300 transition-all space-y-1 relative overflow-hidden group/item">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#64748b] flex items-center gap-1.5 font-medium">
              <Eye className="w-3.5 h-3.5 text-purple-600" /> Impressions
            </span>
            <span className="text-[11px] text-emerald-700 font-bold flex items-center bg-emerald-100 px-1.5 py-0.5 rounded font-mono">
              <ArrowUpRight className="w-3 h-3" /> {DASHBOARD_METRICS.impressionsGrowth}
            </span>
          </div>
          <p className="text-2xl font-extrabold font-display text-[#1e1b4b]">{DASHBOARD_METRICS.impressions}</p>
          <svg className="w-full h-6 pt-1 text-emerald-500" viewBox="0 0 100 25" fill="none">
            <path d="M0 22 Q 30 18, 60 8 T 100 3" stroke="currentColor" strokeWidth="2" fill="none" />
          </svg>
        </div>

        {/* Conversions */}
        <div className="p-4 rounded-xl bg-purple-50/50 border border-purple-100 hover:border-purple-300 transition-all space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#64748b] flex items-center gap-1.5 font-medium">
              <Zap className="w-3.5 h-3.5 text-purple-600" /> Engagement
            </span>
            <span className="text-[11px] text-emerald-700 font-bold flex items-center bg-emerald-100 px-1.5 py-0.5 rounded font-mono">
              <ArrowUpRight className="w-3 h-3" /> {DASHBOARD_METRICS.conversionsGrowth}
            </span>
          </div>
          <p className="text-2xl font-extrabold font-display text-[#1e1b4b]">{DASHBOARD_METRICS.conversions}</p>
        </div>

        {/* ROAS */}
        <div className="p-4 rounded-xl bg-purple-100/60 border border-purple-300 transition-all space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xs text-purple-800 flex items-center gap-1.5 font-bold">
              <TrendingUp className="w-3.5 h-3.5 text-purple-600" /> Avg. ROAS
            </span>
            <span className="text-[11px] text-emerald-700 font-bold flex items-center bg-emerald-100 px-1.5 py-0.5 rounded font-mono">
              <ArrowUpRight className="w-3 h-3" /> {DASHBOARD_METRICS.roasGrowth}
            </span>
          </div>
          <p className="text-2xl font-extrabold font-display text-purple-700">{DASHBOARD_METRICS.roas}</p>
        </div>
      </div>

      {/* Traffic Sources Progress Bar Breakdown */}
      <div className="space-y-2.5 pt-3 border-t border-purple-100">
        <div className="flex justify-between items-center text-xs text-[#64748b]">
          <span className="font-semibold">Traffic Channel Share</span>
          <span className="text-[10px] font-mono text-purple-700 font-bold">Social 75% | Paid 15% | Search 10%</span>
        </div>
        <div className="w-full h-2.5 rounded-full bg-purple-100 flex overflow-hidden p-0.5 border border-purple-200">
          <div className="h-full bg-purple-600 rounded-l-full" style={{ width: "75%" }} />
          <div className="h-full bg-indigo-500" style={{ width: "15%" }} />
          <div className="h-full bg-purple-400 rounded-r-full" style={{ width: "10%" }} />
        </div>
      </div>
    </div>
  );
}
