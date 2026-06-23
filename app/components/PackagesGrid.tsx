"use client";

import React from "react";
import { Clock, Car, Star, ArrowRight, ShieldCheck } from "lucide-react";

export default function PackagesGrid() {
  const tours = [
    {
      title: "Imperial Grand Rajasthan Odyssey",
      route: "Jaipur • Jodhpur • Udaipur • Jaisalmer",
      duration: "8 Days / 7 Nights",
      fleet: "Maharaja Tempo (1x1 Luxury)",
      price: "₹34,500",
      perPerson: "per guest minimum",
      img: "https://images.unsplash.com/photo-1477584308802-e98673b4b1f8?auto=format&fit=crop&w=600&q=80",
      rating: "4.9"
    },
    {
      title: "Classic Golden Triangle Connoisseur",
      route: "Delhi • Agra (Taj Mahal) • Jaipur Legacy",
      duration: "5 Days / 4 Nights",
      fleet: "Chauffeur Executive SUV",
      price: "₹18,200",
      perPerson: "per guest minimum",
      img: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=600&q=80",
      rating: "4.8"
    },
    {
      title: "Himalayan high-Altitude Spiti Escape",
      route: "Manali • Kaza • Chandratal Lake Circuit",
      duration: "9 Days / 8 Nights",
      fleet: "4x4 Premium SUV Fleet Only",
      price: "₹42,000",
      perPerson: "per guest minimum",
      img: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80",
      rating: "5.0"
    },
    {
      title: "Kerala Backwaters & Spice Trails",
      route: "Cochin • Munnar • Alleppey Houseboat",
      duration: "6 Days / 5 Nights",
      fleet: "Luxury Air-Suspended Coach",
      price: "₹22,800",
      perPerson: "per guest minimum",
      img: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=600&q=80",
      rating: "4.9"
    }
  ];

  return (
    <section className="w-full bg-[#fcfdfd] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {tours.map((pkg, i) => (
            <div 
              key={i} 
              className="bg-white rounded-[2.5rem] border border-gray-100 overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 group grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Left Side: Large Visual Layout Frame */}
              <div className="lg:col-span-5 relative min-h-[240px] bg-gray-100 overflow-hidden">
                <img 
                  src={pkg.img} 
                  alt={pkg.title} 
                  className="w-full h-full object-cover absolute inset-0 transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-[#072219]/80 backdrop-blur-md px-3 py-1 rounded-xl flex items-center space-x-1.5 text-xs text-white font-bold border border-emerald-900/20">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span>{pkg.rating}</span>
                </div>
              </div>

              {/* Right Side: Information Matrix Blocks */}
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-gray-400">
                    <span className="flex items-center space-x-1 bg-gray-50 px-2.5 py-1 rounded-md">
                      <Clock className="w-3.5 h-3.5 text-[#4EAF8E]" />
                      <span className="text-[#072219]">{pkg.duration}</span>
                    </span>
                    <span className="flex items-center space-x-1 bg-emerald-50/50 px-2.5 py-1 rounded-md text-[#4EAF8E]">
                      <Car className="w-3.5 h-3.5" />
                      <span>{pkg.fleet}</span>
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-black text-[#072219] tracking-tight leading-tight group-hover:text-[#4EAF8E] transition-colors duration-300">
                    {pkg.title}
                  </h3>
                  
                  <p className="text-xs sm:text-sm text-gray-400 font-medium leading-relaxed bg-[#fcfdfd] border border-dashed border-gray-200/60 p-2.5 rounded-xl">
                    <span className="text-gray-500 font-extrabold block text-[10px] uppercase tracking-wider">Route Blueprint:</span>
                    {pkg.route}
                  </p>
                </div>

                {/* Pricing & Explicit Actions Trigger Segment */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100 gap-4">
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">{pkg.perPerson}</span>
                    <span className="text-2xl font-black text-[#072219] tracking-tight">{pkg.price}</span>
                  </div>

                  <button className="bg-[#072219] group-hover:bg-[#4EAF8E] text-white px-5 py-3.5 rounded-xl font-bold text-xs tracking-wider uppercase transition-all duration-300 flex items-center space-x-2 shrink-0">
                    <span>Secure Booking</span>
                    <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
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