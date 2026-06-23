"use client";

import React from "react";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";

export default function ContactFormSection() {
  return (
    <section className="w-full bg-[#fcfdfd] py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid Wrapper mapping image_0b0bfb.png structure */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start bg-white border border-gray-100 p-6 sm:p-12 lg:p-16 rounded-[3rem] shadow-xl">
          
          {/* Left Block: Form Interface */}
          <div className="order-2 lg:order-1 lg:col-span-7 space-y-6 w-full">
            <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-bold text-[#072219] uppercase tracking-wider block mb-2 pl-1">Your Email</label>
                  <div className="relative">
                    <input 
                      type="email" 
                      placeholder="Your Email" 
                      className="w-full bg-[#fcfdfd] border border-gray-200 focus:border-[#4EAF8E] rounded-2xl py-3.5 pl-4 pr-10 text-xs text-gray-800 font-medium focus:outline-none transition-all"
                    />
                    <Mail className="absolute right-4 top-4 w-4 h-4 text-gray-400" />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-[#072219] uppercase tracking-wider block mb-2 pl-1">Your Phone</label>
                  <div className="relative">
                    <input 
                      type="tel" 
                      placeholder="Your Phone" 
                      className="w-full bg-[#fcfdfd] border border-gray-200 focus:border-[#4EAF8E] rounded-2xl py-3.5 pl-4 pr-10 text-xs text-gray-800 font-medium focus:outline-none transition-all"
                    />
                    <Phone className="absolute right-4 top-4 w-4 h-4 text-gray-400" />
                  </div>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-[#072219] uppercase tracking-wider block mb-2 pl-1">Your Address</label>
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Your Address" 
                    className="w-full bg-[#fcfdfd] border border-gray-200 focus:border-[#4EAF8E] rounded-2xl py-3.5 pl-4 pr-10 text-xs text-gray-800 font-medium focus:outline-none transition-all"
                  />
                  <MapPin className="absolute right-4 top-4 w-4 h-4 text-gray-400" />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-[#072219] uppercase tracking-wider block mb-2 pl-1">Message</label>
                <div className="relative">
                  <textarea 
                    rows={4}
                    placeholder="Write Message..." 
                    className="w-full bg-[#fcfdfd] border border-gray-200 focus:border-[#4EAF8E] rounded-2xl py-3.5 pl-4 pr-10 text-xs text-gray-800 font-medium focus:outline-none transition-all resize-none"
                  />
                  <Mail className="absolute right-4 top-4 w-4 h-4 text-gray-400" />
                </div>
              </div>

              <button className="w-full bg-[#4EAF8E] hover:bg-[#072219] text-white py-4 px-6 rounded-2xl font-black text-xs tracking-widest uppercase shadow-md transition-all duration-300 flex items-center justify-center space-x-2 transform hover:-translate-y-0.5">
                <span>Send Message</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

          {/* Right Block: Brand Info Meta Layout */}
          <div className="order-1 lg:order-2 lg:col-span-5 space-y-6 w-full lg:border-l lg:border-gray-100 lg:pl-12">
            <div className="space-y-3">
              <div className="inline-flex items-center space-x-1">
                <span className="text-xs font-black tracking-widest text-[#4EAF8E] uppercase">Message Us</span>
                <span className="text-[#4EAF8E] text-xs">〰</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-[#072219] tracking-tight leading-tight">
                Voyages of Wonder of Exploring Unknown
              </h2>
              <p className="text-gray-400 font-light text-xs sm:text-sm leading-relaxed">
                Hamara help desk system completely active rehta hai premium transit operations manage karne ke liye. Contact detail verify kijiye:
              </p>
            </div>

            {/* Structured Meta Blocks matching image_0b0bfb.png typography */}
            <div className="space-y-6 pt-4">
              
              <div className="flex items-start space-x-4">
                <div className="bg-emerald-50 text-[#4EAF8E] p-3 rounded-xl shrink-0 mt-0.5">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Requesting A Call</span>
                  <span className="text-base font-black text-[#072219] tracking-tight block mt-0.5">(629) 555-0129</span>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-emerald-50 text-[#4EAF8E] p-3 rounded-xl shrink-0 mt-0.5">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Open Hours</span>
                  <span className="text-base font-black text-[#072219] tracking-tight block mt-0.5">9 am - 8 pm</span>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-emerald-50 text-[#4EAF8E] p-3 rounded-xl shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Location</span>
                  <span className="text-sm font-black text-[#072219] tracking-tight block mt-0.5 leading-snug">
                    6391 Elgin St. Celina, Delaware 10299
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}