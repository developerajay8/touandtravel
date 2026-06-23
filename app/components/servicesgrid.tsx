"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

export default function ServicesGrid() {
  // 9 Real-world Travel Destination Services Data array mapping
  const services = [
    {
      title: "Jaisalmer Desert Safari",
      description: "Explore the golden sand dunes, camel safaris, and majestic fort life of the Thar Desert.",
      image: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=500&q=80",
    },
    {
      title: "Chittorgarh Fort Tour",
      description: "Step into history with massive historical fortresses, legendary towers, and Rajput pride.",
      image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=500&q=80",
    },
    {
      title: "Udaipur Lake Palace",
      description: "Experience the romance of the City of Lakes with royal boat rides and luxury palaces.",
      image: "https://images.unsplash.com/photo-1595658658481-d53d3f999875?auto=format&fit=crop&w=500&q=80",
    },
    {
      title: "Jaipur Pink City Walk",
      description: "Discover Hawa Mahal, vibrant traditional bazaars, and rich cultural heritage spots.",
      image: "https://images.unsplash.com/photo-1477584322813-247e9293a378?auto=format&fit=crop&w=500&q=80",
    },
    {
      title: "Goa Beach Escape",
      description: "Relax alongside beautiful tropical sandy shores, water sports, and vibrant nightlife.",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=500&q=80",
    },
    {
      title: "Manali Alpine Heights",
      description: "Journey through snow-capped Himalayan ridges, paragliding tracks, and mountain passes.",
      image: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=500&q=80",
    },
    {
      title: "Paris Romantic Gateways",
      description: "Fly international to view the Eiffel Tower, classical art galleries, and scenic cafes.",
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=500&q=80",
    },
    {
      title: "Maldives Coral Atolls",
      description: "Dive into crystal clear turquoise waters with luxury overwater private villas.",
      image: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=500&q=80",
    },
    {
      title: "Swiss Alps Exploration",
      description: "Ride scenic mountain trains through pristine snowscapes and green valleys.",
      image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=500&q=80",
    },
  ];

  return (
    <section className="w-full bg-[#072219] text-white py-16 lg:py-24 relative overflow-hidden">
      
      {/* Background Top Subtle Grid Lines */}
      <div className="absolute inset-x-0 top-0 h-40 opacity-10 pointer-events-none">
        <div className="w-full h-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 relative">
        
        {/* Header Titles */}
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center space-x-2">
            <span className="text-[#4EAF8E] text-xs">〰</span>
            <span className="text-xs font-bold tracking-widest text-[#4EAF8E] uppercase">
              Coaching Support
            </span>
            <span className="text-[#4EAF8E] text-xs">〰</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight max-w-2xl mx-auto leading-tight">
            Nature's Playground <br /> Exploring the Great
          </h2>
        </div>

        {/* 9 Services Responsive Grid Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((item, index) => (
            <div 
              key={index} 
              className="bg-[#0b2b20] border border-emerald-950/40 rounded-3xl overflow-hidden flex h-44 group hover:border-[#4EAF8E]/40 hover:shadow-xl transition-all duration-300"
            >
              
              {/* Left Column: Image Asset Frame */}
              <div className="w-2/5 relative overflow-hidden h-full">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Right Column: Context Information Space */}
              <div className="w-3/5 p-4 sm:p-5 flex flex-col justify-between text-left">
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-white tracking-tight line-clamp-1 group-hover:text-[#4EAF8E] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 font-normal text-xs leading-relaxed line-clamp-3">
                    {item.description}
                  </p>
                </div>

                {/* Read More Inline Link Anchor */}
                <div className="pt-2">
                  <button className="inline-flex items-center space-x-1.5 text-xs font-bold tracking-wider text-white hover:text-[#4EAF8E] transition-colors group/btn">
                    <span>Read More</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}