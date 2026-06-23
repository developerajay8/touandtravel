"use client";

import React from "react";
import { ShieldCheck, Eye, Wrench, Sparkles } from "lucide-react";

export default function SafetyStandards() {
  const pillars = [
    { 
      title: "24/7 Live GPS Tracked", 
      desc: "Every single asset contains enterprise dual-active tracking systems monitored dynamically from our primary hub.", 
      icon: <Eye className="w-5 h-5" /> 
    },
    { 
      title: "In-House Garages", 
      desc: "Vehicles undergo comprehensive multi-point diagnostic checks before every trip assignment. No breakdowns.", 
      icon: <Wrench className="w-5 h-5" /> 
    },
    { 
      title: "Verified Uniformed Crew", 
      desc: "Experienced highway specialists fully vetted by background checks and trained in luxury client protocols.", 
      icon: <ShieldCheck className="w-5 h-5" /> 
    }
  ];

  return (
    <section className="w-full bg-[#ffffff] text-white md:py-24 py-10 relative overflow-hidden">
      {/* Absolute Decorative Glow Layers */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-[#4EAF8E]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#4EAF8E]/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Block Editorial Text */}
          <div className="lg:col-span-4 space-y-5">
            <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-3 py-1 rounded-full">
              <Sparkles className="w-3 h-3 text-[#4EAF8E]" />
              <span className="text-[10px] font-black tracking-widest text-[#4EAF8E] uppercase">Absolute Guardrails</span>
            </div>
            <h2 className="text-3xl sm:text-4xl text-black font-black tracking-tight leading-tight">
              The Ownership <br />Advantage.
            </h2>
            <p className="text-black font-light text-sm sm:text-base leading-relaxed">
              Because we do not rely on external marketplace rentals or third-party vehicle suppliers, your safety, privacy, and protocol maintenance are completely handled in-house.
            </p>
          </div>

          {/* Right Premium Grid Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {pillars.map((p, idx) => (
              <div 
                key={idx} 
                className="bg-gradient-to-b from-[#0b2b20] to-[#072219] border-l-2 border-t border-r border-b border-emerald-900/30 border-l-[#4EAF8E] p-8 rounded-2xl space-y-6 hover:border-emerald-700/50 shadow-xl transition-all duration-300 group hover:-translate-y-1"
              >
                <div className="bg-[#072219] border border-emerald-800/40 w-12 h-12 rounded-xl flex items-center justify-center text-[#4EAF8E] shadow-inner group-hover:bg-[#4EAF8E] group-hover:text-[#072219] transition-all duration-500">
                  {p.icon}
                </div>
                <div className="space-y-2">
                  <h3 className="text-base font-extrabold text-white tracking-tight">{p.title}</h3>
                  <p className="text-xs text-gray-400 font-light leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}