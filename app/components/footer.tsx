"use client";

import React from "react";
import { Compass, Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-[#072219] text-white pt-16 overflow-hidden border-t border-emerald-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Split Grid Layout mirroring image_d5e027.png */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-x-12 pb-12 border-b border-emerald-800/20">
          
          {/* LEFT PANEL BLOCK: Brand Identity & Contacts (5 Columns) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 lg:space-y-0 lg:border-r lg:border-emerald-800/20 lg:pr-12">
            
            {/* Logo Section */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2 cursor-pointer group">
                          <div className="bg-[#072219] font-bold text-white p-2 rounded-full transition-transform duration-300 group-hover:rotate-12">
                            <Compass className="w-7 h-7" />
                          </div>
                          <span className="text-2xl tracking-tight font-bold text-[#ffffff]">
                            Breezio
                          </span>
                        </div>
            </div>

            {/* Contact Meta Details Info */}
            <div className="space-y-4 pt-4">
              <div className="text-sm font-normal text-gray-400">
                <span className="font-bold text-white block sm:inline mr-2">Contacts us on:</span>
                <a href="mailto:hello@breezio.com" className="text-emerald-300 hover:text-[#4EAF8E] transition-colors underline decoration-emerald-800 underline-offset-4">
                  hello@breezio.com
                </a>
              </div>
              
              {/* Global Rights/Copyright row shifted cleanly */}
              <p className="text-xs text-gray-500 font-medium tracking-wide">
                &copy; {new Date().getFullYear()} Breezio — The Premium Travel Collective. All rights reserved.
              </p>
            </div>

          </div>

          {/* RIGHT PANEL BLOCK: Call to Action Headers & Navigation Links (7 Columns) */}
          <div className="lg:col-span-7 space-y-10 lg:pl-4">
            
            {/* Upper Action Banner Section */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-8 border-b border-emerald-800/20 gap-6">
              <div className="space-y-2 max-w-md">
                <h3 className="text-lg font-bold tracking-tight text-white">Elevate Your Network</h3>
                <p className="text-xs text-emerald-100/60 leading-relaxed font-light">
                  Join our exclusive inner travel circle — connect with global explorers, share rare destination itineraries, and discover beyond modern boundaries.
                </p>
              </div>
              <button className="whitespace-nowrap self-start sm:self-auto bg-[#4EAF8E] hover:bg-white text-[#072219] font-black text-xs tracking-widest uppercase py-3.5 px-6 rounded-full shadow-md transition-all duration-300 flex items-center space-x-2 group">
                <span>Join The Circle</span>
                <ArrowUpRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>

            {/* Nav Links Column Matrix Layout */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
              
              {/* List Grid 1 */}
              <div className="space-y-4">
                <h4 className="text-xs font-black tracking-widest text-[#4EAF8E] uppercase">Menu</h4>
                <ul className="space-y-2.5 text-sm text-gray-400 font-medium">
                  <li><a href="#" className="hover:text-white transition-colors block">Home</a></li>
                  <li><a href="#" className="hover:text-white transition-colors block">Expeditions</a></li>
                  <li><a href="#" className="hover:text-white transition-colors block">Seasonal Passes</a></li>
                  <li><a href="#" className="hover:text-white transition-colors block">Travel Blog</a></li>
                </ul>
              </div>

              {/* List Grid 2 */}
              <div className="space-y-4">
                <h4 className="text-xs font-black tracking-widest text-[#4EAF8E] uppercase">About</h4>
                <ul className="space-y-2.5 text-sm text-gray-400 font-medium">
                  <li><a href="#" className="hover:text-white transition-colors block">Mission & Vision</a></li>
                  <li><a href="#" className="hover:text-white transition-colors block">Our Story</a></li>
                  <li><a href="#" className="hover:text-white transition-colors block">Curators Team</a></li>
                  <li><a href="#" className="hover:text-white transition-colors block">Membership</a></li>
                </ul>
              </div>

              {/* List Grid 3 */}
              <div className="space-y-4 col-span-2 sm:col-span-1">
                <h4 className="text-xs font-black tracking-widest text-[#4EAF8E] uppercase">Offices</h4>
                <ul className="space-y-2.5 text-xs text-gray-400 font-light leading-relaxed">
                  <li className="flex items-start space-x-2">
                    <MapPin className="w-3.5 h-3.5 text-[#4EAF8E] shrink-0 mt-0.5" />
                    <span>74 Elite Square, New Delhi, India</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Phone className="w-3.5 h-3.5 text-[#4EAF8E] shrink-0" />
                    <span>+91 11 4059 9000</span>
                  </li>
                </ul>
              </div>

            </div>

          </div>

        </div>

        {/* BOTTOM FULL-WIDTH HUGE WATERMARK TYPOGRAPHY: Matches text layout in image_d5e027.png */}
        <div className="w-full pt-6 select-none pointer-events-none text-center">
          <h1 className="text-[10vw] font-black tracking-tighter text-white/5 uppercase leading-none block select-none">
            FAST TRAVELS
          </h1>
        </div>

      </div>
    </footer>
  );
}