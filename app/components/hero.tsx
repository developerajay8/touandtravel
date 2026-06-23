"use client";

import React from "react";
import { MoveRight, Play, User } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative w-full min-h-[calc(100vh-7rem)] flex items-center pt-8 pb-24 lg:pt-16 lg:pb-24 overflow-hidden">
      
      {/* INLINE CSS ANIMATIONS (No Tailwind config change needed!) */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes customFloat {
          0%, 100% { transform: translateY(0px) rotate(12deg); }
          50% { transform: translateY(-15px) rotate(15deg); }
        }
        @keyframes customBounce {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes gridPulse {
          0%, 100% { opacity: 0.15; transform: scale(1) rotate(45deg); }
          50% { opacity: 0.35; transform: scale(1.05) rotate(48deg); }
        }
        .animate-custom-float { animation: customFloat 5s ease-in-out infinite; }
        .animate-custom-bounce { animation: customBounce 4s ease-in-out infinite; }
        .animate-grid-pulse { animation: gridPulse 6s ease-in-out infinite; }
      `}} />

      {/* Decorative Animated Dynamic Vector Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Subtle Geometrical Grid Framework Cubes */}
        <div className="absolute top-12 left-6 w-32 h-32 border border-emerald-500/20 rounded-xl animate-grid-pulse" />
        <div className="absolute bottom-24 left-16 w-48 h-48 border border-emerald-500/10 rounded-3xl rotate-12" style={{ animation: 'gridPulse 8s ease-in-out infinite' }} />
        <div className="absolute top-24 right-12 w-40 h-40 border border-emerald-500/10 rounded-full -rotate-45" />
        
        {/* Airway Dotted Trace Flight Path */}
        <svg className="absolute right-12 top-16 w-72 h-48 text-emerald-400/30 hidden md:block" viewBox="0 0 300 200" fill="none">
          <path 
            d="M10,150 Q120,20 200,80 T290,10" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeDasharray="6 8"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Main Hero Left Content Column */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            
            <div className="inline-flex items-center space-x-2 bg-emerald-950/50 border border-emerald-800/40 px-4 py-1.5 rounded-full">
              <span className="text-xs font-bold tracking-widest text-[#4EAF8E] uppercase">
                Relax Travel
              </span>
              <span className="text-[#4EAF8E] text-xs">〰</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1] text-white">
              Your Journey To <br />
              <span className="text-white">Peace Begins Here</span>
            </h1>

            <p className="text-gray-300 max-w-xl mx-auto lg:mx-0 text-base sm:text-lg font-light leading-relaxed">
              Plan your perfect escape with handpicked destinations and stress-free travel experiences.
            </p>

            {/* Action Call-To-Action Triggers */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button className="w-full sm:w-auto bg-white text-[#072219] hover:bg-emerald-50 px-8 py-4 rounded-full font-bold text-sm tracking-wide shadow-lg transition-all duration-200 flex items-center justify-center space-x-2 group">
                <span>Book Your Trip</span>
                <MoveRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button className="w-full sm:w-auto bg-transparent border border-white/20 hover:border-white/60 hover:bg-white/5 px-6 py-4 rounded-full font-bold text-sm tracking-wide transition-all duration-200 flex items-center justify-center space-x-2">
                <span className="bg-white/10 p-1.5 rounded-full">
                  <Play className="w-3.5 h-3.5 fill-white text-white" />
                </span>
                <span>Travel Story video</span>
              </button>
            </div>

            {/* Social Proof Trust Endorsements Metrics */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-6 border-t border-emerald-900/40">
              <div className="flex -space-x-3">
                {[
                  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
                  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80",
                  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80"
                ].map((src, i) => (
                  <img 
                    key={i}
                    className="w-10 h-10 rounded-full border-2 border-[#072219] object-cover shadow-md" 
                    src={src} 
                    alt="Active global explorer testimonial avatar" 
                  />
                ))}
              </div>
              <div className="text-sm font-medium text-emerald-100/90 text-center sm:text-left">
                <span className="font-bold text-white block sm:inline">2.0k Happy Travelers</span> reviews & counting
              </div>
            </div>

          </div>

          {/* Hero Right Media Composite Frame Column */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end pt-8 lg:pt-0">
            
            {/* Structural Core Graphic Shell bounding aspect ratio box */}
            <div className="relative w-full max-w-md md:max-w-lg md:h-[600px] aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-sky-400 shadow-2xl transform hover:scale-[1.01] transition-all duration-500">
              
              {/* Dynamic Backdrop Environment Landscape */}
              <img 
                src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=800&q=80" 
                alt="Beautiful tourist landmark travel destination"
                className="w-full h-full object-cover"
              />

              {/* Floating Layer Container overlaying the traveler portrait centered */}
              <div className="absolute inset-0 flex items-center justify-center p-8 bg-gradient-to-t from-black/10 via-transparent to-transparent">
                <div className="relative w-full h-full flex items-center justify-center">
                  <img 
                    src="https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=600&q=80"
                    alt="Traveler enjoying her journey layout"
                    className="w-[85%] h-[75%] object-cover rounded-2xl shadow-xl border-4 border-white/10"
                  />
                </div>
              </div>

              {/* Interactive Status Notice Badge Card */}
              <div className="absolute bottom-8 left-6 right-6 md:left-8 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/20 flex items-center space-x-4 max-w-xs animate-custom-bounce">
                <div className="bg-[#072219] text-white p-3 rounded-xl shadow-inner">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-gray-900 font-bold text-sm">User name</h4>
                  <p className="text-gray-500 text-xs font-medium">Your itinerary is ready!</p>
                </div>
              </div>
            </div>

            {/* Jet Airplane Floating Component Accent Badge */}
            <div className="absolute -right-4 top-1/3 z-20 pointer-events-none hidden sm:block animate-custom-float">
              <div className="relative bg-[#E85D44] p-4 rounded-2xl shadow-2xl flex items-center justify-center">
                <svg className="w-12 h-12 text-white transform -rotate-45" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L14 19v-5.5l8 2.5z"/>
                </svg>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Torn Slit Ragged Paper Bottom Mask Trim Line Separator */}
      <div className="absolute bottom-0 left-0 right-0 w-full pointer-events-none select-none z-30">
        <svg 
          className="w-full h-12 md:h-20 lg:h-24 fill-white translate-y-[2px]" 
          viewBox="0 0 1440 100" 
          preserveAspectRatio="none"
        >
          <path d="M0,32L24,42.7C48,53,96,75,144,74.7C192,75,240,53,288,42.7C336,32,384,32,432,48C480,64,528,96,576,96C624,96,672,64,720,48C768,32,816,32,864,42.7C912,53,960,75,1008,80C1056,85,1104,75,1152,64C1200,53,1248,43,1296,48C1344,53,1392,75,1416,85.3L1440,96L1440,100L1416,100C1392,100,1344,100,1296,100C1248,100,1200,100,1152,100C1104,100,1056,100,1008,100C960,100,912,100,864,100C816,100,768,100,720,100C672,100,624,100,576,100C528,100,480,100,432,100C384,100,336,100,288,100C240,100,192,100,144,100C96,100,48,100,24,100L0,100Z"></path>
        </svg>
      </div>

    </section>
  );
}