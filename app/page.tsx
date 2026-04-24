import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import UseCase from "@/components/UseCase";
import Pain from "@/components/Pain";
import TheShift from "@/components/TheShift";
import WhatBosDoes from "@/components/WhatBosDoes";
import HowItWorks from "@/components/HowItWorks";
import WhyItMatters from "@/components/WhyItMatters";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main style={{ background: "#000000" }} className="min-h-screen">
      <Navbar />
      <Hero />
      <div className="section-divider" />
      <UseCase />
      <div className="section-divider" />
      <Pain />
      <div className="section-divider" />
      <TheShift />
      <div className="section-divider" />
      <WhatBosDoes />
      <div className="section-divider" />
      <HowItWorks />
      <div className="section-divider" />
      <WhyItMatters />
      <div className="section-divider" />
      <CTASection />
      <Footer />
    </main>
  );
}
