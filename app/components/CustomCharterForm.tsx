"use client";

import React from "react";
import { Send, MapPin, Bus, Compass, ChevronDown } from "lucide-react";

export default function CustomCharterForm() {
  return (
    <section className="w-full bg-white py-24 relative overflow-hidden">
      {/* Clean Subtle Grid Accent */}
      <div className="absolute inset-0 opacity-[0.015] pointer-events-none bg-[radial-gradient(#072219_1px,transparent_1px)] [background-size:20px_20px]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-[#072219] rounded-[3rem] p-8 sm:p-12 lg:p-16 shadow-2xl relative overflow-hidden">
          
          {/* Absolute Ambient Element */}
          <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-[#4EAF8E]/10 rounded-full blur-[80px]" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Header Content Area */}
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center space-x-2 bg-emerald-950 border border-emerald-900 px-3 py-1 rounded-full">
                <Compass className="w-3 h-3 text-[#4EAF8E]" />
                <span className="text-[10px] font-black tracking-widest text-[#4EAF8E] uppercase">Tailored Logistics</span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                Need a Private <br />Custom Fleet Plan?
              </h3>
              <p className="text-emerald-100/60 font-light text-sm leading-relaxed max-w-sm">
                Drop your route setup preferences. Our operations dispatch coordinators will map options matching your schedule accurately.
              </p>
            </div>

            {/* Premium Modular Input Segment Block */}
            <div className="lg:col-span-7 bg-[#0b2b20] p-6 sm:p-8 rounded-[2rem] border border-emerald-900/30 space-y-4 shadow-xl">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Input 1 */}
                <div className="relative group">
                  <label className="text-[10px] font-bold text-[#4EAF8E] uppercase tracking-wider block mb-2 px-1">Route Intent</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-3.5 w-4 h-4 text-gray-500 group-focus-within:text-[#4EAF8E] transition-colors" />
                    <input 
                      type="text" 
                      placeholder="e.g. Delhi - Jaipur - Udaipur" 
                      className="w-full bg-[#072219] border border-emerald-950 focus:border-emerald-800 rounded-xl py-3.5 pl-11 pr-4 text-xs text-white focus:outline-none transition-all placeholder:text-gray-600 font-medium" 
                    />
                  </div>
                </div>
                
                {/* Input 2 */}
                <div className="relative group">
                  <label className="text-[10px] font-bold text-[#4EAF8E] uppercase tracking-wider block mb-2 px-1">Fleet Category</label>
                  <div className="relative">
                    <Bus className="absolute left-4 top-3.5 w-4 h-4 text-gray-500 group-focus-within:text-[#4EAF8E] transition-colors" />
                    <select className="w-full bg-[#072219] border border-emerald-950 focus:border-emerald-800 rounded-xl py-3.5 pl-11 pr-10 text-xs text-gray-400 focus:outline-none transition-all font-medium appearance-none cursor-pointer">
                      <option>Select Configuration</option>
                      <option>Luxury Sedan (4 Seats)</option>
                      <option>Maharaja Tempo (12-16 Seats)</option>
                      <option>Premium Coach (45 Seats)</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-4 w-3.5 h-3.5 text-gray-500 pointer-events-none" />
                  </div>
                </div>

              </div>

              {/* Wide Scale Button Layout */}
              <div className="pt-2">
                <button className="w-full bg-[#4EAF8E] hover:bg-white text-[#072219] font-black text-xs tracking-widest uppercase py-4 rounded-xl transition-all duration-300 flex items-center justify-center space-x-2 shadow-md transform hover:-translate-y-0.5">
                  <span>Verify Availability Window</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}