"use client";

import React from "react";
import { GrInstagram, GrLinkedin } from "react-icons/gr";
// import { Linkedin, Twitter, Compass } from "lucide-react";

export default function TeamCurators() {
  const curators = [
    {
      name: "Aarav Sharma",
      role: "Founder & Chief Explorer",
      img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    },
    {
      name: "Elena Rostova",
      role: "Head of Destination Curation",
      img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
    },
    {
      name: "Marcus Sterling",
      role: "Logistics Framework Architect",
      img: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=400&q=80",
    },
  ];

  return (
    <section className="w-full bg-[#fcfdfd] py-20 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2">
            <span className="text-[#4EAF8E] text-xs">〰</span>
            <span className="text-xs font-bold tracking-widest text-[#4EAF8E] uppercase">The Visionaries</span>
            <span className="text-[#4EAF8E] text-xs">〰</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#072219] tracking-tight">
            Meet Our Expedition Curators
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {curators.map((c, i) => (
            <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300 group">
              <div className="w-full aspect-[4/5] overflow-hidden relative">
                <img 
                  src={c.img} 
                  alt={c.name} 
                  className="w-full h-full object-cover transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#072219]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div className="flex space-x-3">
                    <a href="#" className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-[#4EAF8E] transition-colors">
                      <GrLinkedin className="w-4 h-4" />
                    </a>
                    <a href="#" className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-[#4EAF8E] transition-colors">
                      <GrInstagram className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
              <div className="p-6 space-y-1">
                <h3 className="text-lg font-black text-[#072219] tracking-tight">{c.name}</h3>
                <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">{c.role}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}