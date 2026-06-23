"use client";

import React, { useState } from "react";
import { Plus, Minus, HelpCircle } from "lucide-react";

export default function FAQMini() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    { q: "Booking confirmation kitne time me milti hai?", a: "Hamare digital portal par request receive hote hi 15 minutes ke andar custom quote aur availability updates share kar diye jate hain." },
    { q: "Kya inter-state traveling permit charges included hain?", a: "Haan, aapke customized layout packages rates me state boundaries tax, toll plaza tickets, aur driver allowances upfront included hote hain." },
    { q: "Emergency cancelation policies kya hain?", a: "Departures se 48 gante pehle tak zero-penalty refund or adjustment window available ki jati hai." }
  ];

  return (
    <section className="w-full bg-white py-16 lg:py-24 border-t border-gray-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        <div className="text-center space-y-2 mb-12">
          <div className="inline-flex items-center space-x-1.5 text-[#4EAF8E]">
            <HelpCircle className="w-4 h-4" />
            <span className="text-[10px] font-black tracking-widest uppercase">Quick Solutions</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-black text-[#072219] tracking-tight">Immediate General Queries</h3>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div 
                key={idx} 
                className="border border-gray-100 rounded-2xl bg-[#fcfdfd] overflow-hidden transition-all"
              >
                <button 
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-5 text-left text-xs sm:text-sm font-extrabold text-[#072219] tracking-tight focus:outline-none"
                >
                  <span>{faq.q}</span>
                  {isOpen ? <Minus className="w-4 h-4 text-[#4EAF8E] shrink-0 ml-2" /> : <Plus className="w-4 h-4 text-[#4EAF8E] shrink-0 ml-2" />}
                </button>
                
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs text-gray-400 font-light leading-relaxed border-t border-gray-50 bg-white">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}