"use client";

import React from "react";
import { STATS_PROOF } from "@/data/siteData";

export function StatsBand() {
  return (
    <section className="py-20 bg-gradient-to-r from-purple-700 via-purple-600 to-indigo-700 text-white relative overflow-hidden shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {STATS_PROOF.map((stat, idx) => (
            <div key={idx} className="space-y-2 p-4">
              <p className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display tracking-tight text-white">
                {stat.value}
              </p>
              <p className="text-sm font-semibold uppercase tracking-wider text-purple-100 font-mono">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
