"use client";

import React from "react";
import { Compass, ShieldCheck, Sparkles, MoveDown } from "lucide-react";

export default function ServicesHero() {
  const scrollToExplore = () => {
    window.scrollTo({
      top: window.innerHeight * 0.85,
      behavior: "smooth",
    });
  };

  return (
    <section className="w-full bg-[#072219] text-white pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden relative">
      
      {/* Cinematic Background Layer */}
      <div className="absolute inset-0 z-0 scale-100 opacity-80">
        <img 
          src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1600&q=80" 
          alt="Luxury travel across India backdrop" 
          className="w-full h-full object-cover object-center"
        />
        {/* Deep Gradient Overlay matching your core palette */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#072219]/95 via-[#072219]/80 to-[#072219]" />
      </div>

      {/* Ambient Lighting Accents */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#4EAF8E]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8 max-w-4xl">
        
        {/* Micro Tagline */}
        <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-[#4EAF8E]" />
          <span className="text-xs font-bold tracking-widest text-[#4EAF8E] uppercase">
            100% Owned Fleet & Operations
          </span>
        </div>

        {/* Main Title Heading */}
        <div className="space-y-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.1]">
            Premium Logistics.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-emerald-100 to-[#4EAF8E]">
              Uncompromised Journeys.
            </span>
          </h1>
          
          <p className="text-emerald-100/70 font-light text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed pt-2">
            Hum sub-contracting nahi karte. Hamari apni luxury cars, specialized coaches aur custom Maharaja Tempos ke sath pure India me flawless luxury scaling ka anubhav kijiye.
          </p>
        </div>

        {/* Trust Tags Matrix */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-2xl mx-auto pt-4">
          {[
            "Premium Maharaja Seating",
            "In-House Command Center",
            "Chauffeur Specialists Only"
          ].map((tag, idx) => (
            <div 
              key={idx} 
              className="bg-[#0b2b20]/60 border border-emerald-900/40 px-4 py-3 rounded-2xl flex items-center justify-center space-x-2 backdrop-blur-sm"
            >
              <ShieldCheck className="w-4 h-4 text-[#4EAF8E] shrink-0" />
              <span className="text-xs font-bold tracking-wide text-gray-200">{tag}</span>
            </div>
          ))}
        </div>

        {/* Interactive Smooth Scroll Indicator */}
        <div className="pt-8 flex flex-col items-center justify-center">
          <button 
            onClick={scrollToExplore}
            className="group p-3 bg-white/5 border border-white/10 hover:border-[#4EAF8E]/40 rounded-full transition-all duration-300 transform hover:scale-105"
          >
            <MoveDown className="w-5 h-5 text-gray-400 group-hover:text-[#4EAF8E] animate-bounce" />
          </button>
        </div>

      </div>
    </section>
  );
}