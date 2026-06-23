"use client";

import React from "react";
import { Sparkles, CalendarRange, ArrowUpRight } from "lucide-react";

export default function CustomItineraryCTA() {
  return (
    <section className="w-full bg-white py-20 lg:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[3rem] overflow-hidden bg-[#072219] p-8 sm:p-12 lg:p-16 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-12">
          
          {/* Background Ambient Accents */}
          <div className="absolute inset-0 opacity-10">
            <img 
              src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80" 
              alt="Nature trail landscape overlay" 
              className="w-full h-full object-cover mix-blend-overlay"
            />
          </div>
          <div className="absolute top-0 left-1/3 w-96 h-96 bg-[#4EAF8E]/10 rounded-full blur-[100px] pointer-events-none" />

          {/* Text Left side column layout */}
          <div className="relative z-10 max-w-xl space-y-4 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 bg-emerald-950 border border-emerald-900 px-3 py-1 rounded-full mx-auto lg:mx-0">
              <Sparkles className="w-3 h-3 text-[#4EAF8E]" />
              <span className="text-[10px] font-black tracking-widest text-[#4EAF8E] uppercase">Bespoke Curation</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white leading-tight">
              None of these match <br className="hidden sm:inline" /> your specific timeframe?
            </h2>
            <p className="text-emerald-100/60 font-light text-xs sm:text-sm leading-relaxed">
              Don't compromise. Connect directly with our Senior Destination Architects. Hum aapke comfort count, timeline, aur choices ke mutabik customized route matrix build karenge.
            </p>
          </div>

          {/* Button right side column layout */}
          <div className="relative z-10 shrink-0 w-full sm:w-auto">
            <button className="w-full sm:w-auto bg-[#4EAF8E] hover:bg-white text-[#072219] px-8 py-4 rounded-xl font-black text-xs tracking-widest uppercase shadow-xl transition-all duration-300 flex items-center justify-center space-x-3 group transform hover:-translate-y-0.5">
              <CalendarRange className="w-4 h-4" />
              <span>Design Custom Route</span>
              <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}