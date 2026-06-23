"use client";

import React from "react";
import { Sparkles, MapPin, Calendar, Compass } from "lucide-react";

export default function PackagesHero() {
  return (
    <section className="w-full bg-[#072219] text-white pt-28 pb-16 lg:pt-36 lg:pb-24 relative overflow-hidden">
      {/* Background Graphic Grid Grid */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#4EAF8E_1px,transparent_1px)] [background-size:32px_32px]" />
      <div className="absolute -top-40 right-1/4 w-[500px] h-[500px] bg-[#4EAF8E]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6 max-w-3xl">
        <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full">
          <Sparkles className="w-3.5 h-3.5 text-[#4EAF8E]" />
          <span className="text-xs font-bold tracking-widest text-[#4EAF8E] uppercase">All-Inclusive Fixed Rates</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1]">
          Signature Indian <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-emerald-100 to-[#4EAF8E]">
            Expedition Packages
          </span>
        </h1>

        <p className="text-emerald-100/60 font-light text-sm sm:text-base md:text-lg max-w-xl mx-auto leading-relaxed">
          Hamari in-house cars aur premium Maharaja tempos ke sath safely aur comfortably transform kijiye apne traveling style ko. Select your verified route trajectory.
        </p>

        {/* Quick Segment Filter Trajectory Tag Bars */}
        <div className="pt-6 flex flex-wrap items-center justify-center gap-2 max-w-xl mx-auto">
          {["All Circuits", "Rajasthan Royal", "Himalayan Ridge", "Golden Triangle Tours", "South Heritage"].map((tag, idx) => (
            <button 
              key={idx} 
              className={`text-[11px] font-bold tracking-wider px-4 py-2 rounded-xl border transition-all duration-300 ${
                idx === 0 
                  ? "bg-[#4EAF8E] text-white border-[#4EAF8E] shadow-md" 
                  : "bg-[#0b2b20] text-gray-400 border-emerald-950 hover:border-emerald-800/60 hover:text-white"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}