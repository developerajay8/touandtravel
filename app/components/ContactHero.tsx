"use client";

import React from "react";
import { Sparkles, Headphones, Clock } from "lucide-react";

export default function ContactHero() {
  return (
    <section className="w-full bg-[#072219] text-white pt-28 pb-16 lg:pt-36 lg:pb-24 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[radial-gradient(#4EAF8E_1px,transparent_1px)] [background-size:24px_24px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#4EAF8E]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6 max-w-3xl">
        <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full">
          <Sparkles className="w-3.5 h-3.5 text-[#4EAF8E]" />
          <span className="text-xs font-bold tracking-widest text-[#4EAF8E] uppercase">Direct Operation Desk</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1]">
          Connect With Our <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-emerald-100 to-[#4EAF8E]">
            Transit Architects
          </span>
        </h1>

        <p className="text-emerald-100/60 font-light text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
          Hamare pass koi generic ticketing bots nahi hain. Direct call kijiye ya form fill kijiye hamari specialized route planning team ko help karne ke liye.
        </p>
      </div>
    </section>
  );
}