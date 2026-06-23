"use client";

import React from "react";
import { ShieldCheck, Coffee, Hotel, HeartHandshake } from "lucide-react";

export default function InclusionsBanner() {
  const assets = [
    { title: "Premium Star Stays", desc: "Hand-picked, verified partner luxury hotels and boutique heritage forts.", icon: <Hotel className="w-5 h-5 text-[#4EAF8E]" /> },
    { title: "Complimentary Snack Vaults", desc: "Chilled organic hydration liquids and select snacking elements inside all fleet units.", icon: <Coffee className="w-5 h-5 text-[#4EAF8E]" /> },
    { title: "24/7 Dedicated Concierge", desc: "Live backend flight/train connection syncing with your transit pilot crew.", icon: <HeartHandshake className="w-5 h-5 text-[#4EAF8E]" /> }
  ];

  return (
    <section className="w-full bg-[#072219] text-white py-16 relative overflow-hidden border-t border-emerald-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="bg-[#0b2b20] border border-emerald-950 rounded-[2.5rem] p-8 sm:p-10 lg:p-12 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-4 space-y-2">
              <span className="text-[10px] font-black tracking-widest text-[#4EAF8E] uppercase block">Breezio Protocols</span>
              <h3 className="text-2xl font-black tracking-tight text-white">Standard Across Every Package</h3>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {assets.map((item, idx) => (
                <div key={idx} className="space-y-3 bg-[#072219]/60 p-5 rounded-2xl border border-emerald-950">
                  <div className="bg-[#0b2b20] w-10 h-10 rounded-xl flex items-center justify-center border border-emerald-900/50">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-white tracking-tight">{item.title}</h4>
                    <p className="text-xs text-gray-400 font-light leading-relaxed mt-1">{item.desc}</p>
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