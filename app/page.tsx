import React from "react";
// import Navbar from "./components/navabr";
import Hero from "./components/hero";
import WhyChooseUs from "./components/whychooseus";
import ServicesGrid from "./components/servicesgrid";
import Testimonial from "./components/testimonial";
import Partners from "./components/partners";
import ProcessWorkflow from "./components/processworkflow";
import DestinationBanner from "./components/DestinationBanner";
import FleetGrid from "./components/FleetShowcase";
// import Footer from "./components/footer";


export default function Home() {
  return (
    <main className="relative w-full min-h-screen bg-[#072219] text-white font-sans overflow-x-hidden selection:bg-[#4EAF8E] selection:text-white">
      {/* 1. Header Section */}
      {/* <Navbar /> */}
      
      {/* 2. Hero Presentation Section */}
      <Hero />
      
      {/* Content continuation below torn edge goes here */}
      {/* <div className="w-full bg-white text-gray-900 min-h-[20vh]"> */}
        <WhyChooseUs/>
      {/* </div> */}

      <ServicesGrid/>
      <FleetGrid/>
      <Testimonial/>
      <Partners/>
      <ProcessWorkflow/>
      <DestinationBanner/>
      {/* <Footer/> */}
    </main>
  );
}