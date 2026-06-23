"use client";

import React from "react";

export default function Partners() {
  const logos = [
    { name: "HubSpot", url: "https://cdn.worldvectorlogo.com/logos/hubspot.svg" },
    { name: "HubSpot", url: "https://cdn.worldvectorlogo.com/logos/hubspot.svg" },
    { name: "HubSpot", url: "https://cdn.worldvectorlogo.com/logos/hubspot.svg" },
    { name: "HubSpot", url: "https://cdn.worldvectorlogo.com/logos/hubspot.svg" },
    { name: "HubSpot", url: "https://cdn.worldvectorlogo.com/logos/hubspot.svg" },
    { name: "HubSpot", url: "https://cdn.worldvectorlogo.com/logos/hubspot.svg" },
    { name: "HubSpot", url: "https://cdn.worldvectorlogo.com/logos/hubspot.svg" },
    { name: "HubSpot", url: "https://cdn.worldvectorlogo.com/logos/hubspot.svg" },
    { name: "HubSpot", url: "https://cdn.worldvectorlogo.com/logos/hubspot.svg" },
    { name: "HubSpot", url: "https://cdn.worldvectorlogo.com/logos/hubspot.svg" },
    { name: "HubSpot", url: "https://cdn.worldvectorlogo.com/logos/hubspot.svg" },
    
   
  ];

  return (
    <section className="w-full bg-[#0b2b20] py-12 border-t border-b border-gray-100 overflow-hidden relative">
      
      {/* Dynamic Infinite Marquee Horizontal Keyframe Animation Injection */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marqueeScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee-infinite {
          display: flex;
          width: max-content;
          animation: marqueeScroll 25s linear infinite;
        }
      `}} />

      <div className="max-w-7xl mx-auto px-4 relative flex items-center justify-center">
        {/* Overflow bounding tracker container */}
        <div className="w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]">
          <div className="animate-marquee-infinite space-x-16 sm:space-x-24 md:space-x-32 py-2">
            
            {/* Iteration Pass 1 */}
            {logos.map((logo, idx) => (
              <div key={`p1-${idx}`} className="h-7 sm:h-9 opacity-40 hover:opacity-80 transition-opacity duration-300 flex-shrink-0 grayscale hover:grayscale-0 flex items-center">
                <img src={logo.url} alt={`${logo.name} logo alignment`} className="h-full object-contain max-w-[130px]" />
              </div>
            ))}

            {/* Duplicated Iteration Pass 2 for Seamless Continuous Infinite Scrolling Gaps */}
            {logos.map((logo, idx) => (
              <div key={`p2-${idx}`} className="h-7 sm:h-9 opacity-40 hover:opacity-80 transition-opacity duration-300 flex-shrink-0 grayscale hover:grayscale-0 flex items-center">
                <img src={logo.url} alt={`${logo.name} logo alignment`} className="h-full object-contain max-w-[130px]" />
              </div>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
}