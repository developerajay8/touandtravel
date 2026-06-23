"use client";

import React from "react";
import { ArrowRight, Compass, Sparkles } from "lucide-react";

export default function DestinationBanner() {
  return (
    <section className="w-full bg-white py-10 px-4 sm:px-6 lg:px-8 overflow-hidden">
      
      {/* Container with Maximum constraints to match your layout grid */}
      <div className="max-w-7xl mx-auto relative rounded-[2.5rem] overflow-hidden min-h-[460px] sm:min-h-[520px] flex items-center justify-center shadow-2xl group">
        
        {/* Immersive High-Res Panoramic Background Landscape */}
        <div className="absolute inset-0 z-0 scale-100 group-hover:scale-105 transition-transform duration-[2000ms] ease-out">
          <img 
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80" 
            alt="Majestic scenic mountain ridge travel backdrop" 
            className="w-full h-full object-cover"
          />
          {/* Multi-layered custom vignette overlay to keep text hyper-readable */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-[#072219]/60 to-[#072219]/90 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#072219]/40 via-transparent to-[#072219]/40" />
        </div>

        {/* Ambient Decorative Light Rays / Gradients */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#4EAF8E]/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none" />

        {/* Core Narrative Presentation Layer */}
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4 sm:px-8 py-12 space-y-6 sm:space-y-8 flex flex-col items-center">
          
          {/* Micro Tagline Indicator */}
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 rounded-full animate-pulse">
            <Sparkles className="w-3.5 h-3.5 text-[#4EAF8E]" />
            <span className="text-xs font-bold tracking-widest text-white uppercase">
              Limited Seasonal Expeditions
            </span>
          </div>

          {/* Premium Headline Statement */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.15] drop-shadow-sm">
            Experience the Magic of <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-emerald-100 to-[#4EAF8E]">
              Uncharted Frontiers Today
            </span>
          </h2>

          {/* Context Explainer Copy */}
          <p className="text-emerald-100/80 font-light text-sm sm:text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            Discover breathtaking vistas, local heritage trails, and custom tailored itineraries in the world's most iconic destinations.
          </p>

          {/* Action Interactive Glassmorphic Button */}
          <div className="pt-2 w-full sm:w-auto">
            <button className="w-full sm:w-auto bg-white hover:bg-[#4EAF8E] text-[#072219] hover:text-white px-8 py-4 rounded-full font-black text-sm tracking-widest uppercase shadow-lg transition-all duration-300 flex items-center justify-center space-x-3 group/btn transform hover:-translate-y-0.5">
              <Compass className="w-4 h-4 animate-spin-slow group-hover/btn:rotate-45 transition-transform duration-500" />
              <span>Reserve Your Tour Now</span>
              <div className="bg-[#072219] group-hover/btn:bg-white p-1.5 rounded-full text-white group-hover/btn:text-[#4EAF8E] transition-colors duration-300">
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}