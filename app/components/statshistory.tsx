"use client";

import React, { useState } from "react";
import { Flag, Globe2, Compass, ShieldCheck, ArrowRight } from "lucide-react";

export default function StatsHistory() {
  const [hoveredIndex, setHoveredIndex] = useState(0);

  const milestones = [
    {
      year: "2018",
      title: "The First Ascent",
      desc: "Launched Breezio with 3 hand-mapped desert paths, defining rare custom luxury travel protocols from day one.",
      icon: <Flag className="w-5 h-5" />,
      metric: "03 Paths Launched"
    },
    {
      year: "2021",
      title: "Global Crossings",
      desc: "Expanded operations seamlessly across 14 distinct countries, securing elite local curator networks.",
      icon: <Globe2 className="w-5 h-5" />,
      metric: "14 Countries Added"
    },
    {
      year: "2026",
      title: "Conscious Travel",
      desc: "Certified 100% carbon-neutral operational mapping models to safeguard global heritage locations indefinitely.",
      icon: <Compass className="w-5 h-5" />,
      metric: "100% Sustainable"
    }
  ];

  return (
    <section className="w-full bg-[#072219] text-white py-20 lg:py-28 relative overflow-hidden">
      
      {/* Decorative Premium Grid Vector Background overlay */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none mix-blend-overlay bg-[radial-gradient(#4EAF8E_1px,transparent_1px)] [background-size:24px_24px]" />
      
      {/* Soft Ambient Glow */}
      <div className="absolute -bottom-48 -right-48 w-96 h-96 bg-[#4EAF8E]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT SIDE: High-End Content Description & Cards (7 Columns) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <div className="inline-flex items-center space-x-2">
                <span className="text-[#4EAF8E] text-xs">〰</span>
                <span className="text-xs font-bold tracking-widest text-[#4EAF8E] uppercase">
                  Our Evolution Matrix
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight">
                An Ever-Evolving Legacy <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                  of Flawless Exploration
                </span>
              </h2>
            </div>

            {/* Interactive Cards Container */}
            <div className="space-y-4 w-full">
              {milestones.map((m, i) => {
                const isSelected = hoveredIndex === i;
                return (
                  <div
                    key={i}
                    onMouseEnter={() => setHoveredIndex(i)}
                    className={`p-6 rounded-3xl border transition-all duration-500 cursor-pointer flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative group ${
                      isSelected
                        ? "bg-[#0b2b20] border-[#4EAF8E]/40 shadow-xl shadow-black/20"
                        : "bg-transparent border-emerald-900/40 hover:border-emerald-800/60"
                    }`}
                  >
                    {/* Inner Content Area */}
                    <div className="flex items-start space-x-5 max-w-xl">
                      <div className={`p-3.5 rounded-2xl transition-all duration-500 ${
                        isSelected 
                          ? "bg-[#4EAF8E] text-[#072219]" 
                          : "bg-emerald-950/60 text-[#4EAF8E] group-hover:text-white"
                      }`}>
                        {m.icon}
                      </div>
                      <div className="space-y-1.5">
                        <div className="flex items-center space-x-3">
                          <span className={`text-xs font-black tracking-wider px-2 py-0.5 rounded-md ${
                            isSelected ? "bg-[#4EAF8E]/20 text-[#4EAF8E]" : "bg-emerald-950 text-gray-400"
                          }`}>
                            {m.year}
                          </span>
                          <h3 className="text-lg font-black tracking-tight text-white">{m.title}</h3>
                        </div>
                        <p className={`text-xs sm:text-sm leading-relaxed transition-colors duration-300 ${
                          isSelected ? "text-emerald-100/80" : "text-gray-400 group-hover:text-gray-300"
                        }`}>
                          {m.desc}
                        </p>
                      </div>
                    </div>

                    {/* Desktop Hover Indicator Arrow */}
                    <div className="hidden sm:block">
                      <ArrowRight className={`w-5 h-5 transition-all duration-300 ${
                        isSelected ? "text-[#4EAF8E] translate-x-0 opacity-100" : "-translate-x-2 opacity-0 group-hover:opacity-40"
                      }`} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT SIDE: Premium Floating Metric Highlight Box (5 Columns) */}
          <div className="lg:col-span-5 w-full flex justify-center lg:justify-end">
            <div className="w-full max-w-sm bg-gradient-to-b from-[#0b2b20] to-[#072219] border border-emerald-950 rounded-[2.5rem] p-8 text-center relative shadow-2xl flex flex-col justify-between aspect-square min-h-[380px]">
              
              {/* Premium Corner Frame Badge */}
              <div className="absolute top-6 left-6 text-emerald-800">
                <ShieldCheck className="w-6 h-6 opacity-30" />
              </div>

              {/* Dynamic Metric Display based on Hovered State */}
              <div className="my-auto space-y-4 animate-fade-in">
                <span className="text-[10px] font-black tracking-widest text-[#4EAF8E] uppercase block">
                  Milestone Achievement
                </span>
                
                {/* Big Dynamic Counter Text */}
                <div className="text-4xl sm:text-5xl font-black tracking-tighter text-white h-16 flex items-center justify-center">
                  {milestones[hoveredIndex].metric}
                </div>
                
                <div className="w-12 h-[1px] bg-emerald-800/60 mx-auto" />
                
                <p className="text-xs text-gray-400 max-w-[200px] mx-auto font-light leading-relaxed">
                  Verified excellence protocols mapped successfully by Breezio Curators.
                </p>
              </div>

              {/* Minimalist Tab Navigation Dots synced to hover index */}
              <div className="flex justify-center space-x-2 pt-4">
                {milestones.map((_, idx) => (
                  <div
                    key={idx}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      hoveredIndex === idx ? "w-6 bg-[#4EAF8E]" : "w-1.5 bg-emerald-900"
                    }`}
                  />
                ))}
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}