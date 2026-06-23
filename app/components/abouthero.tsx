"use client";

import React from "react";
import { Compass, Sparkles } from "lucide-react";

export default function AboutHero() {
  return (
    <section className="w-full bg-[#072219] text-white pt-24 pb-20  lg:pb-28 overflow-hidden relative">
      {/* Background radial soft light blur */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#4EAF8E]/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Space */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-[#4EAF8E]" />
              <span className="text-xs font-bold tracking-widest text-[#4EAF8E] uppercase">
                Our Genesis Story
              </span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1]">
              Crafting Rare <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-emerald-100 to-[#4EAF8E]">
                Journeys Since 2018
              </span>
            </h1>
            
            <p className="text-emerald-100/70 font-light text-base sm:text-lg max-w-xl leading-relaxed">
              We don't build standard travel packages. Breezio was founded on a simple disruptive premise: to transform premium global exploration into effortless, highly immersive local cultural legacies.
            </p>
          </div>

          {/* Right Floating Display Images */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4 relative">
            <div className="col-span-7 relative pt-[20%]">
              <div className="absolute inset-0 bg-emerald-500/10 rounded-3xl blur-2xl transform -rotate-6 scale-95 pointer-events-none" />
              <img 
                src="https://images.unsplash.com/photo-1539635278303-d4002c07eae3?auto=format&fit=crop&w=600&q=80" 
                alt="Explorers mapping trails" 
                className="w-full aspect-[3/4] object-cover rounded-3xl shadow-2xl border border-emerald-800/30 relative z-10"
              />
            </div>
            <div className="col-span-5 flex flex-col justify-end">
              <img 
                src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=500&q=80" 
                alt="Scenic road tracks" 
                className="w-full aspect-square object-cover rounded-3xl shadow-xl border border-emerald-800/20 mb-8"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}