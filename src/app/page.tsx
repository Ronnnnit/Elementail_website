import React from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AboutSection } from "@/components/AboutSection";
import { ServicesBento } from "@/components/ServicesBento";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { IndustriesMarquee } from "@/components/IndustriesMarquee";
import { StatsBand } from "@/components/StatsBand";
import { WorkPreview } from "@/components/WorkPreview";
import { TestimonialsCoverflow } from "@/components/TestimonialsCoverflow";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#05040a] text-[#e7e2fb] overflow-hidden">
      <Navbar />
      <Hero />
      <AboutSection />
      <ServicesBento />
      <ProcessTimeline />
      <WhyChooseUs />
      <IndustriesMarquee />
      <StatsBand />
      <WorkPreview />
      <TestimonialsCoverflow />
      <ContactSection />
      <Footer />
    </main>
  );
}
