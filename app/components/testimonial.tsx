"use client";

import React, { useState } from "react";
import { Quote, Star, ArrowRight, ArrowLeft } from "lucide-react";

export default function Testimonial() {
  const [active, setActive] = useState(0);

  const testimonials = [
    {
      text: "Our trip through Jaisalmer and Udaipur completely changed how we view heritage travel. Breezio handled every single logistics detail, letting us fully immerse ourselves in local customs without a single second of stress.",
      author: "Kathleen Smith",
      role: "Luxury Explorer",
      rating: 5,
      location: "Thar Desert Tour",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
      image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80"
    },
    {
      text: "From the towering ramparts of Chittorgarh to the serene lakes of the south, the execution was flawless. The local experts provided depths of historical context you simply cannot find inside standard guidebooks.",
      author: "Marcus Vance",
      role: "Cultural Historian",
      rating: 5,
      location: "Forts & Palaces Walk",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
      image: "https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=1000&q=80"
    },
    {
      text: "Our trip through Jaisalmer and Udaipur completely changed how we view heritage travel. Breezio handled every single logistics detail, letting us fully immerse ourselves in local customs without a single second of stress.",
      author: "Kathleen Smith",
      role: "Luxury Explorer",
      rating: 5,
      location: "Thar Desert Tour",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
      image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80"
    },
  ];

  const handleNext = () => {
    setActive((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="w-full bg-[#fcfdfd] py-20 lg:py-28 overflow-hidden relative">
      
      {/* Background Accent Grid Layer */}
      <div className="absolute top-12 left-12 opacity-5 pointer-events-none hidden xl:block text-[#072219]">
        <div className="grid grid-cols-6 gap-2">
          {Array.from({ length: 24 }).map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 bg-current rounded-full" />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Setup */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 lg:mb-16 gap-4">
          <div className="space-y-3 text-left">
            <div className="inline-flex items-center space-x-2">
              <span className="text-xs font-bold tracking-widest text-[#4EAF8E] uppercase">
                Guest Reviews
              </span>
              <span className="text-[#4EAF8E] text-xs">〰</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-[#072219] tracking-tight">
              Stories From Our Global <br /> Wanderlust Community
            </h2>
          </div>

          {/* Premium Control Arrows */}
          <div className="flex items-center space-x-3 self-start md:self-auto">
            <button 
              onClick={handlePrev}
              className="p-3 rounded-full border border-gray-200 text-[#072219] hover:bg-[#072219] hover:text-white transition-all duration-300"
              aria-label="Previous testimonial"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button 
              onClick={handleNext}
              className="p-3 rounded-full bg-[#4EAF8E] text-white hover:bg-[#072219] shadow-md transition-all duration-300"
              aria-label="Next testimonial"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Master Content Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Block: Creative Visual Frame (7 Columns) */}
          <div className="w-full lg:col-span-7 relative min-h-[300px] sm:min-h-[400px] lg:min-h-full rounded-[2rem] overflow-hidden group shadow-lg">
            
            {/* Smooth transition backdrop images */}
            {testimonials.map((t, idx) => (
              <div 
                key={idx}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                  active === idx ? "opacity-100 scale-100 z-10" : "opacity-0 scale-105 z-0"
                }`}
              >
                <img 
                  src={t.image} 
                  alt={t.location} 
                  className="w-full h-full object-cover transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#072219]/70 via-transparent to-black/20" />
              </div>
            ))}

            {/* Float Badge On Image */}
            <div className="absolute bottom-6 left-6 z-20 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-xl border border-white/20">
              <span className="text-[11px] font-black tracking-widest text-[#072219] uppercase block">
                Featured Location
              </span>
              <span className="text-xs font-medium text-gray-600">
                {testimonials[active].location}
              </span>
            </div>

          </div>

          {/* Right Block: Dynamic Quote Details Board (5 Columns) */}
          <div className="w-full lg:col-span-5 bg-[#072219] rounded-[2rem] p-8 sm:p-12 flex flex-col justify-between text-white relative shadow-xl border border-emerald-950">
            
            {/* Geometric watermark inside the box */}
            <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none translate-x-12 translate-y-12">
              <Quote className="w-64 h-64 text-white transform rotate-180" />
            </div>

            <div className="space-y-6 relative z-10">
              
              {/* Top Row Indicators */}
              <div className="flex items-center justify-between">
                <div className="flex space-x-1">
                  {Array.from({ length: testimonials[active].rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#4EAF8E] text-[#4EAF8E]" />
                  ))}
                </div>
                <span className="bg-white/10 px-3 py-1 rounded-full text-[10px] tracking-widest font-bold text-[#4EAF8E] uppercase border border-emerald-800/50">
                  Verified Trip
                </span>
              </div>

              {/* Main Testimonial Statement */}
              <p className="text-gray-100 font-light text-base sm:text-lg leading-relaxed min-h-[160px] lg:min-h-[180px]">
                "{testimonials[active].text}"
              </p>

            </div>

            {/* Author Footer Profile Information Block */}
            <div className="flex items-center justify-between pt-6 border-t border-emerald-900/40 relative z-10 mt-6 lg:mt-0">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <img 
                    src={testimonials[active].avatar} 
                    alt={testimonials[active].author}
                    className="w-14 h-14 rounded-full object-cover border-2 border-[#4EAF8E] shadow-md"
                  />
                  <div className="absolute -bottom-1 -right-1 bg-[#4EAF8E] p-1.5 rounded-full text-white shadow-sm">
                    <Quote className="w-2.5 h-2.5 fill-white text-white transform rotate-180" />
                  </div>
                </div>
                <div>
                  <h4 className="text-white font-black text-base tracking-tight">
                    {testimonials[active].author}
                  </h4>
                  <p className="text-emerald-300/80 text-xs font-semibold">
                    {testimonials[active].role}
                  </p>
                </div>
              </div>

              {/* Micro Pagination Dots */}
              <div className="flex space-x-1">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActive(index)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      active === index ? "w-5 bg-[#4EAF8E]" : "w-1.5 bg-emerald-900"
                    }`}
                    aria-label={`Jump to review ${index + 1}`}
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