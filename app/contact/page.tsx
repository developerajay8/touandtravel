import React from "react";
import ContactHero from "../components/ContactHero";
import FAQMini from "../components/faqmini";
import ContactFormSection from "../components/contactforsection";


export default function ContactPage() {
  return (
    <main className="relative w-full min-h-screen bg-white">
      
      {/* Functional Flow Structure */}
      <ContactHero />
      <ContactFormSection />
      <FAQMini />
     
    </main>
  );
}