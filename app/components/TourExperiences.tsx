"use client";

import React from "react";
import { Compass, Palmtree, Tent, Milestone, ArrowUpRight } from "lucide-react";

export default function TourExperiences() {
  const experiences = [
    {
      title: "Royal Rajasthan Circuit",
      desc: "Delivered in our Maharaja Tempos. Cruise across Jaipur, Jodhpur, and Udaipur with custom step-on heritage guides.",
      img: "https://images.unsplash.com/photo-1477584308802-e98673b4b1f8?auto=format&fit=crop&w=500&q=80",
      icon: <Milestone className="w-5 h-5" />
    },
    {
      title: "Himalayan Ridge Cruises",
      desc: "All-wheel-drive luxury SUVs built to glide over rugged hairpins across Manali, Leh, and Spiti Valley comfortably.",
      img: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=500&q=80",
      icon: <Compass className="w-5 h-5" />
    },
    {
      title: "Corporate Retreat Logistics",
      desc: "Flawless multi-coach fleet scheduling for large-scale corporate conferences and luxury offsite deployments.",
      img: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=500&q=80",
      icon: <Tent className="w-5 h-5" />
    }
  ];

  return (
    <section className="w-full bg-[#072219] text-white py-20 lg:py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold tracking-widest text-[#4EAF8E] uppercase block">Signature Services</span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">Curated Indian Expeditions</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {experiences.map((exp, i) => (
            <div key={i} className="bg-[#0b2b20] border border-emerald-950 rounded-[2rem] overflow-hidden group hover:border-[#4EAF8E]/30 transition-all duration-500 flex flex-col justify-between">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img src={exp.img} alt={exp.title} className="w-full h-full object-cover transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b2b20] to-transparent" />
                <div className="absolute top-4 left-4 bg-[#072219]/80 backdrop-blur-md p-3 rounded-xl text-[#4EAF8E] border border-emerald-900/40">
                  {exp.icon}
                </div>
              </div>
              
              <div className="p-6 sm:p-8 space-y-4 flex-grow flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="text-xl font-extrabold tracking-tight text-white">{exp.title}</h3>
                  <p className="text-xs sm:text-sm text-emerald-100/60 leading-relaxed font-light">{exp.desc}</p>
                </div>
                <div className="pt-4 flex items-center text-xs font-black tracking-widest text-[#4EAF8E] uppercase space-x-1 group-hover:text-white transition-colors cursor-pointer">
                  <span>View Itinerary</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}