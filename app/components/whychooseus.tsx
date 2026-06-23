"use client";

import React from "react";
import { CheckCircle2, Phone, MoveRight } from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      title: "Marketing Services",
      description: "Et purus duis sollicitudin dignissim habitant. Egestas nulla quis venenatis cras sed eu massa loren ipsum",
    },
    {
      title: "IT Maintenance",
      description: "Et purus duis sollicitudin dignissim habitant. Egestas nulla quis venenatis cras sed eu massa loren ipsum",
    },
  ];

  return (
    <section className="relative w-full bg-white text-gray-900 py-16 lg:py-24 overflow-hidden">
      
      {/* Decorative Dotted Curves Background Tracking lines */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        <svg className="absolute -left-20 top-0 w-96 h-full text-emerald-800/10 hidden md:block" viewBox="0 0 400 600" fill="none">
          <path d="M-100,50 Q150,150 50,400 T200,600" stroke="currentColor" strokeWidth="2" strokeDasharray="6 6" fill="none" />
        </svg>
        <svg className="absolute -right-10 bottom-0 w-[500px] h-64 text-emerald-800/10" viewBox="0 0 500 200" fill="none">
          <path d="M0,150 Q250,50 500,180" stroke="currentColor" strokeWidth="2" strokeDasharray="6 6" fill="none" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center">
          
          {/* Left Visual Column: Overlapping Frame Layout & Image */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-start">
            
            {/* Outlined Offset Decorative Border Frame Background */}
            <div className="absolute -left-4 -bottom-6 w-[85%] md:w-[75%] lg:w-[90%] aspect-square rounded-2xl border-2 border-[#072219]/30 pointer-events-none hidden sm:block transform -translate-x-2 translate-y-2" />

            {/* Main Visual Image Wrapper Card */}
            <div className="relative w-[90%] md:w-[80%] lg:w-full aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80" 
                alt="Traveler exploring scenic coastal viewpoint" 
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* Floating Experience Counter Metric Card Badge */}
            <div className="absolute right-0 bottom-8 md:right-4 bg-[#072219] text-white py-4 px-6 rounded-2xl shadow-xl flex items-center space-x-3 border border-emerald-900/50 max-w-[200px]">
              <span className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                25
              </span>
              <div className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-emerald-100/80 leading-tight">
                Years Of <br /> Experience
              </div>
            </div>

          </div>

          {/* Right Content Column: Text Copyspace & Callouts */}
          <div className="lg:col-span-7 space-y-6 text-left lg:pl-8">
            
            <div className="inline-flex items-center space-x-2">
              <span className="text-xs font-bold tracking-widest text-[#4EAF8E] uppercase">
                Why Choose Us
              </span>
              <span className="text-[#4EAF8E] text-xs">〰</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#072219] tracking-tight leading-[1.15]">
              Experiencing Traditions <br /> Cultural Immersion
            </h2>

            {/* Feature Checklists Core Description Segment */}
            <div className="space-y-6 pt-2">
              {features.map((item, index) => (
                <div key={index} className="flex items-start space-x-4 group">
                  <div className="mt-1 flex-shrink-0 text-[#4EAF8E] transition-transform duration-200 group-hover:scale-110">
                    <CheckCircle2 className="w-5 h-5 fill-emerald-50 text-emerald-600" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-extrabold text-[#072219] tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-gray-500 font-normal text-sm sm:text-base leading-relaxed max-w-xl">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Panel Actions & Helpline Phone Widget */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-6 pt-6 border-t border-gray-100">
              
              <button className="bg-[#4EAF8E] hover:bg-[#3d9375] text-white px-7 py-3.5 rounded-full font-bold text-sm tracking-wide shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center space-x-2 group w-full sm:w-auto">
                <span>Read More</span>
                <MoveRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="flex items-center space-x-3 justify-center sm:justify-start">
                <div className="bg-emerald-50 p-3 rounded-full text-[#4EAF8E] shadow-sm">
                  <Phone className="w-5 h-5 fill-[#4EAF8E]/20" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-gray-400 block">
                    Need help?
                  </span>
                  <a 
                    href="tel:8085550111" 
                    className="text-base font-black text-[#072219] hover:text-[#4EAF8E] transition-colors"
                  >
                    (808) 555-0111
                  </a>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}