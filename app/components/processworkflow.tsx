"use client";

import React from "react";
import { ShieldCheck, Landmark, Shield, Milestone, Users, Award, FolderCheck, Star } from "lucide-react";

export default function ProcessWorkflow() {
  const steps = [
    {
      num: "01",
      title: "Efficiency Experts",
      desc: "Streamlined operational handling systems mapping perfect routes and hassle-free scheduling records.",
      icon: <ShieldCheck className="w-5 h-5 text-emerald-700" />,
    },
    {
      num: "02",
      title: "Global Entry",
      desc: "Comprehensive worldwide destination connection layers allowing absolute border clearance access.",
      icon: <Landmark className="w-5 h-5 text-emerald-700" />,
    },
    {
      num: "03",
      title: "Passport Plus",
      desc: "Premium end-to-end luxury travel insurance assurance safeguarding each exploration phase.",
      icon: <Shield className="w-5 h-5 text-emerald-700" />,
    },
  ];

  const counters = [
    { value: "200+", label: "Team Member", icon: <Users className="w-5 h-5" /> },
    { value: "20+", label: "Winning Award", icon: <Award className="w-5 h-5" /> },
    { value: "10k+", label: "Complete Project", icon: <FolderCheck className="w-5 h-5" /> },
    { value: "900+", label: "Client Review", icon: <Star className="w-5 h-5" /> },
  ];

  return (
    <section className="w-full bg-white pt-16 px-4 sm:px-6 lg:px-8 pb-20 lg:pt-24 lg:pb-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto ">
        
        {/* UPPER PANEL BLOCK: Process Content Section Header & Flow Cards */}
        <div className="space-y-4 text-center mb-16">
          <div className="inline-flex items-center space-x-2">
            <span className="text-[#4EAF8E] text-xs">〰</span>
            <span className="text-xs font-bold tracking-widest text-[#4EAF8E] uppercase">
              Process Overview
            </span>
            <span className="text-[#4EAF8E] text-xs">〰</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#072219] tracking-tight">
            Where Wanderlust Meets <br className="xs:hidden" /> Reality Destinations
          </h2>
        </div>

        {/* 3 Step Card Process Column Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10 relative">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className="bg-[#0b2b20]/200 border border-gray-100 rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-xl hover:border-emerald-100 transition-all duration-300 relative group flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Floating Meta header rows inside step box info */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-gray-300 tracking-widest block">
                    {step.num}
                  </span>
                  <div className="bg-emerald-50 p-3 rounded-full transition-colors duration-300 ">
                    {step.icon}
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-extrabold text-[#ffffff] tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-gray-300 font-normal text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* BOTTOM PANEL BLOCK: Dark Jade Green Box Matrix holding Counter Badges */}
        <div className="w-full bg-[#072219] text-white rounded-3xl p-8 lg:p-12 shadow-2xl border border-emerald-950/40 relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* Left Narrative Title Intro segment */}
            <div className="lg:col-span-5 space-y-4 text-left">
              <div className="inline-flex items-center space-x-2">
                <span className="text-xs font-bold tracking-widest text-[#4EAF8E] uppercase">
                  Success Story
                </span>
                <span className="text-[#4EAF8E] text-xs">〰</span>
              </div>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight leading-tight">
                Experiencing Traditions <br /> and Customs
              </h3>
              <p className="text-emerald-100/60 font-light text-xs sm:text-sm leading-relaxed max-w-sm">
                Consistently converting exploration logistics into unforgettable rich local community immersions year after year.
              </p>
            </div>

            {/* Right Counter Information Items Matrix Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {counters.map((item, index) => (
                <div 
                  key={index} 
                  className="bg-[#0b2b20] border border-emerald-950/40 p-5 rounded-2xl flex items-center justify-between group hover:border-[#4EAF8E]/30 transition-colors"
                >
                  <div className="space-y-0.5">
                    <span className="text-2xl sm:text-3xl font-black text-white tracking-tight block">
                      {item.value}
                    </span>
                    <span className="text-xs font-semibold text-gray-400 tracking-wide uppercase block">
                      {item.label}
                    </span>
                  </div>
                  <div className="bg-[#072219] text-[#4EAF8E] p-3 rounded-xl border border-emerald-950/40 shadow-inner group-hover:bg-[#4EAF8E] group-hover:text-white transition-all duration-300">
                    {item.icon}
                  </div>
                </div>
              ))}
            </div>

          </div>
          
        </div>

      </div>
    </section>
  );
}