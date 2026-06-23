"use client";

import React from "react";
import { Eye, Target, HeartHandshake } from "lucide-react";

export default function CoreValues() {
  const values = [
    {
      icon: <Eye className="w-6 h-6 text-[#4EAF8E]" />,
      title: "Our Vision",
      desc: "To reconnect the modern explorer with authentic raw heritage systems through unhurried, thoughtful sustainable design routes.",
    },
    {
      icon: <Target className="w-6 h-6 text-[#4EAF8E]" />,
      title: "Our Mission",
      desc: "Eliminating logistical frictions entirely by establishing absolute elite curation protocols so our community can explore flawlessly.",
    },
    {
      icon: <HeartHandshake className="w-6 h-6 text-[#4EAF8E]" />,
      title: "Our Commitment",
      desc: "Investing directly back into local craftsmanship guild circles across every destination, ensuring cultures flourish sustainably.",
    },
  ];

  return (
    <section className="w-full bg-white py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2">
            <span className="text-[#4EAF8E] text-xs">〰</span>
            <span className="text-xs font-bold tracking-widest text-[#4EAF8E] uppercase">What Guides Us</span>
            <span className="text-[#4EAF8E] text-xs">〰</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#072219] tracking-tight">
            Built on Absolute Integrity
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((v, i) => (
            <div key={i} className="bg-[#fcfdfd] border border-gray-100 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 group">
              <div className="bg-[#072219] w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-md transition-colors ">
                {v.icon}
              </div>
              <h3 className="text-xl font-extrabold text-[#072219] tracking-tight mb-3">
                {v.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {v.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}