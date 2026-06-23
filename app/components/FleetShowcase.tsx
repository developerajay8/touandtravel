"use client";

import React from "react";
import { User, Gauge, ShieldCheck, ArrowUpRight, HelpCircle } from "lucide-react";

export default function FleetGrid() {
  const fleetCards = [
    {
      title: "Chauffeur Elite SUV",
      type: "Executive SUV",
      capacity: "6 + 1 Seats",
      pricing: "₹18 / km",
      img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=600&q=80",
      tag: "Top Choice"
    },
    {
      title: "Luxury Maharaja Sedan",
      type: "Premium Sedan",
      capacity: "4 + 1 Seats",
      pricing: "wp-14 / km", // Clean text formatting
      img: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=600&q=80",
      tag: "Business Class"
    },
    {
      title: "Custom 1x1 Tempo Traveller",
      type: "Maharaja Cruiser",
      capacity: "12 - 16 Seats",
      pricing: "₹24 / km",
      img: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=600&q=80",
      tag: "Group Favorite"
    },
    {
      title: "Air-Suspended Luxury Coach",
      type: "Premium Touring Bus",
      capacity: "45 + 2 Seats",
      pricing: "₹45 / km",
      img: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=600&q=80",
      tag: "Heavy Cruiser"
    }
  ];

  return (
    <section className="w-full bg-[#fcfdfd] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper Header Layout */}
        <div className="max-w-3xl mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2">
            <span className="text-[#4EAF8E] text-xs">〰</span>
            <span className="text-xs font-black tracking-widest text-[#4EAF8E] uppercase">Verified Pricing Matrix</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#072219] tracking-tight leading-tight">
            Our In-House Fleet Pricing.<br /> No Hidden Tariffs.
          </h2>
          <p className="text-gray-500 font-light text-sm sm:text-base max-w-xl">
            Hamari gadiyan, hamare rates. Zero middleware charges ke sath perfect transparent traveling options select kijiye.
          </p>
        </div>

        {/* 4-Column Card Grid Structure */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {fleetCards.map((car, idx) => (
            <div 
              key={idx} 
              className="bg-white rounded-[2rem] border border-gray-100 overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 group flex flex-col justify-between"
            >
              
              {/* Card Thumbnail Area */}
              <div className="relative aspect-[12/9] overflow-hidden bg-gray-100">
                <img 
                  src={car.img} 
                  alt={car.title} 
                  className="w-full h-full object-cover transform duration-700 group-hover:scale-105"
                />
                
                {/* Floating Micro Label Badge */}
                <span className="absolute top-4 left-4 bg-[#072219] text-[#4EAF8E] text-[10px] font-black tracking-widest uppercase px-3 py-1 rounded-md shadow-sm border border-emerald-900/30">
                  {car.tag}
                </span>
              </div>

              {/* Bottom Metadata Content Presentation */}
              <div className="p-4 flex-grow flex flex-col justify-between">
                
                {/* Vehicle Classification Names */}
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-[#4EAF8E] tracking-wider uppercase block">
                    {car.type}
                  </span>
                  <h3 className="text-lg font-black text-[#072219] tracking-tight leading-snug group-hover:text-[#4EAF8E] transition-colors duration-300">
                    {car.title}
                  </h3>
                </div>

                {/* Technical Specs Metric Bar */}
                <div className="grid grid-cols-2 gap-2 pt-4 border-t border-gray-50">
                  
                  {/* Seating Column Layout */}
                  <div className="flex items-center space-x-2 bg-[#fcfdfd] p-2.5 rounded-xl border border-gray-100/50">
                    <User className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                    <div className="leading-none">
                      <span className="text-[9px] font-bold text-gray-400 uppercase block">Seating</span>
                      <span className="text-xs font-black text-[#072219] tracking-tight">{car.capacity}</span>
                    </div>
                  </div>

                  {/* Kilometer Dynamic Pricing Metric Column */}
                  <div className="flex items-center space-x-2 bg-emerald-50/30 p-2.5 rounded-xl border border-emerald-100/20">
                    <Gauge className="w-3.5 h-3.5 text-[#4EAF8E] shrink-0" />
                    <div className="leading-none">
                      <span className="text-[9px] font-bold text-[#4EAF8E] uppercase block">Base Rate</span>
                      <span className="text-xs font-black text-[#072219] tracking-tight">{car.pricing}</span>
                    </div>
                  </div>

                </div>

                {/* Premium Interactive Trigger CTA Row */}
                <div className="pt-2">
                  <button className="w-full bg-[#072219] group-hover:bg-[#4EAF8E] text-white py-3 px-4 rounded-xl font-bold text-xs tracking-wider uppercase shadow-sm transition-all duration-300 flex items-center justify-center space-x-2">
                    <span>Reserve Fleet Unit</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>
                </div>

              </div>

            </div>
          ))}
        </div>

        {/* Dynamic Disclaimer Note Block */}
        <div className="mt-8 bg-gray-50/50 border border-gray-100 rounded-2xl p-4 flex items-start space-x-3 max-w-xl">
          <HelpCircle className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
          <p className="text-[11px] text-gray-400 font-normal leading-relaxed">
            * Rates explicitly listed apply exclusively to state-boundary commercial run permits. Route configurations spanning multi-state tolls will carry added standard processing calculations dynamically.
          </p>
        </div>

      </div>
    </section>
  );
}