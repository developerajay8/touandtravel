"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, MoveRight, Compass } from "lucide-react";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  // Mapping explicit route trajectories matching your page stack
  const navLinks = [
    { name: "HOME", path: "/" },
    { name: "ABOUT US", path: "/about-us" },
    { name: "SERVICES", path: "/services" },
    { name: "PACKAGES", path: "/packages" },
    { name: "CONTACT", path: "/contact" },
  ];

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="w-full sticky top-0 z-50">
      {/* Top Announcement Bar */}
      <div className="w-full bg-[#04140F] py-2 px-4 text-center text-[11px] tracking-wider text-emerald-100/90 font-bold border-b border-emerald-950/20 uppercase">
        Stay Longer. Save More—Up to 35% Off Extended Stays!
      </div>

      {/* Main Navigation Bar */}
      <nav className="w-full bg-white text-gray-800 shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo Identity */}
          <Link href="/" onClick={closeMobileMenu} className="flex items-center space-x-2 cursor-pointer group">
            <div className="bg-[#072219] text-white p-2 rounded-full transition-transform duration-300 group-hover:rotate-12">
              <Compass className="w-5 h-5" />
            </div>
            <span className="text-2xl font-black tracking-tight text-[#072219]">
              Breezio
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center space-x-7">
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.name}
                  href={link.path}
                  className={`text-xs font-black tracking-widest transition-colors duration-200 uppercase ${
                    isActive ? "text-[#4EAF8E]" : "text-gray-700 hover:text-[#4EAF8E]"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Desktop Action CTA */}
          <div className="hidden lg:block">
            <Link href="/packages">
              <button className="bg-[#4EAF8E] hover:bg-[#072219] text-white px-6 py-3 rounded-full font-bold text-xs tracking-widest uppercase shadow-sm transition-all duration-300 flex items-center space-x-2 transform hover:-translate-y-0.5">
                <span>Start Exploring</span>
                <MoveRight className="w-4 h-4" />
              </button>
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-xl text-gray-700 hover:bg-gray-100 transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Flyout Menu Panel */}
        <div
          className={`lg:hidden fixed inset-x-0 top-[112px] bg-white border-b border-gray-200 shadow-2xl transition-all duration-300 ease-in-out transform ${
            isMobileMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
          }`}
        >
          <div className="px-4 pt-4 pb-6 space-y-2 max-h-[calc(100vh-8rem)] overflow-y-auto">
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.name}
                  href={link.path}
                  onClick={closeMobileMenu}
                  className={`w-full flex items-center justify-between py-3 px-4 rounded-xl text-xs font-black tracking-widest uppercase transition-all ${
                    isActive 
                      ? "bg-emerald-50 text-[#4EAF8E]" 
                      : "text-gray-800 hover:bg-gray-50 hover:text-[#4EAF8E]"
                  }`}
                >
                  <span>{link.name}</span>
                </Link>
              );
            })}
            
            <div className="pt-4 border-t border-gray-100">
              <Link href="/packages" onClick={closeMobileMenu}>
                <button className="w-full bg-[#4EAF8E] text-white py-3.5 px-4 rounded-full font-black text-xs tracking-widest uppercase text-center flex items-center justify-center space-x-2 shadow-md">
                  <span>Start Exploring</span>
                  <MoveRight className="w-4 h-4" />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}