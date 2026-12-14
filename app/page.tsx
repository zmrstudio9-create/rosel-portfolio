import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Expertise } from "@/components/sections/Expertise";
import { Projects } from "@/components/sections/Projects";
import { AiShowcase } from "@/components/sections/AiShowcase";
import { DesignPortfolio } from "@/components/sections/DesignPortfolio";
import { NetworkingSection } from "@/components/sections/NetworkingSection";
import { GitHubShowcase } from "@/components/sections/GitHubShowcase";
import { Timeline } from "@/components/sections/Timeline";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";

/**
 * Section order mirrors SECTION_LINKS so the floating dock and every numbered
 * eyebrow stay in agreement: 01 About · 02 Expertise · 03 Projects · 04 Design
 * · 05 Networking · 06 Experience · 07 Contact.
 * The wrapper is deliberately transparent so the Tahoe mesh backdrop shows through.
 */
export default function Home() {
  return (
    <div className="relative min-h-screen text-text-primary">
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Expertise />
        <Projects />
        <AiShowcase />
        <DesignPortfolio />
        <NetworkingSection />
        <GitHubShowcase />
        <Timeline />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
