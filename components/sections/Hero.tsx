"use client";

import React from "react";
import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, Github } from "lucide-react";
import { ROZEL_CONFIG } from "@/data/config";

export function Hero() {
  return (
    <section id="home" className="relative min-h-[100svh] pt-24 pb-12 flex items-center overflow-hidden">
      {/* Subtle Technical Grid Background */}
      <div className="absolute inset-0 bg-tech-grid opacity-20 pointer-events-none [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_20%,transparent_80%)]" />

      <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 w-full">
        {/* Topline Telemetry / Coordinates */}
        <div className="flex items-center flex-wrap gap-4 pb-5 border-b border-border text-[10px] font-label font-semibold uppercase tracking-widest text-text-secondary">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent shadow-[0_0_8px_#D9FF00]" />
            </span>
            <span>STATUS:</span>
            <span className="text-text-primary font-bold">{ROZEL_CONFIG.status}</span>
          </div>

          <span className="hidden sm:inline text-border">/</span>

          <div className="flex items-center gap-2">
            <span>COORD:</span>
            <span className="text-text-primary font-bold">{ROZEL_CONFIG.coordinates}</span>
          </div>

          <span className="hidden md:inline text-border">/</span>

          <div className="hidden md:flex items-center gap-2">
            <span>SYS.REF:</span>
            <span className="text-text-primary font-bold">{ROZEL_CONFIG.ref}</span>
          </div>
        </div>

        {/* Asymmetric 2-Column Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center py-10 lg:py-12">
          {/* Left Column: Typography & CTAs (7 cols) */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 mb-6 rounded border border-border bg-surface w-fit text-[10px] font-label font-semibold uppercase tracking-widest">
              <span className="text-accent font-bold">[01]</span>
              <span className="text-text-secondary">ROZEL // CREATIVE TECHNOLOGIST</span>
            </div>

            <h1 className="font-display font-extrabold text-[clamp(2.25rem,5.2vw,5rem)] tracking-[-0.045em] leading-[1.04] uppercase text-text-primary">
              <span className="block">I DESIGN.</span>
              <span className="block">I BUILD.</span>
              <span className="block whitespace-nowrap text-accent">
                I INNOVATE.
              </span>
            </h1>

            <p className="mt-6 text-text-secondary text-base max-w-[560px] leading-[1.62]">
              {ROZEL_CONFIG.description}
            </p>

            {/* Micro Disciplines Strip */}
            <div className="flex items-center flex-wrap gap-2.5 mt-6 font-label text-[10px] uppercase tracking-wider text-text-secondary">
              <span className="px-2.5 py-1 bg-surface border border-border/60 rounded text-text-primary">
                Brand Systems
              </span>
              <span className="text-accent">/</span>
              <span className="px-2.5 py-1 bg-surface border border-border/60 rounded text-text-primary">
                Applied AI
              </span>
              <span className="text-accent">/</span>
              <span className="px-2.5 py-1 bg-surface border border-border/60 rounded text-text-primary">
                Web Architecture
              </span>
              <span className="text-accent">/</span>
              <span className="px-2.5 py-1 bg-surface border border-border/60 rounded text-text-primary">
                Networking
              </span>
            </div>

            {/* CTAs */}
            <div className="flex items-center flex-wrap gap-3 mt-8">
              <a
                href="#projects"
                className="h-[46px] px-6 rounded bg-accent text-black font-label text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#c4e800] transition-all transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                <span>Explore My Work</span>
                <ArrowDownRight size={15} />
              </a>

              <a
                href="#about"
                className="h-[46px] px-6 rounded border border-border bg-surface text-text-primary hover:border-text-primary font-label text-xs font-semibold uppercase tracking-wider flex items-center justify-center transition-all transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                <span>About Me</span>
              </a>

              <a
                href={ROZEL_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-[46px] px-2 text-text-secondary hover:text-accent font-label text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 border-b border-transparent hover:border-accent transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                <Github size={16} />
                <span>GitHub Profile</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          {/* Right Column: Creative Technical Portrait Frame (5 cols) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[390px] rounded border border-border bg-surface p-3 shadow-editorial transition-colors hover:border-accent/40 group">
              {/* Corner crosshairs */}
              <span className="absolute -top-1.5 -left-1.5 text-accent text-xs font-bold font-mono">+</span>
              <span className="absolute -top-1.5 -right-1.5 text-accent text-xs font-bold font-mono">+</span>
              <span className="absolute -bottom-1.5 -left-1.5 text-accent text-xs font-bold font-mono">+</span>
              <span className="absolute -bottom-1.5 -right-1.5 text-accent text-xs font-bold font-mono">+</span>

              {/* Portrait Header */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-border text-[9px] font-label uppercase tracking-widest text-text-secondary">
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_6px_#D9FF00]" />
                  <span className="text-text-primary font-bold">ID // {ROZEL_CONFIG.name}</span>
                </div>
                <span>FIG. 01.1 · CAMBODIA</span>
              </div>

              {/* Portrait Stage */}
              <div className="relative min-h-[390px] sm:min-h-[410px] flex items-end justify-center overflow-hidden rounded bg-[#0F1213] border border-border">
                {/* Radial ambient glow */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_32%,rgba(245,245,240,0.10)_0%,rgba(11,13,14,0)_72%)] pointer-events-none" />
                
                {/* Micro tech grid */}
                <div className="absolute inset-0 bg-tech-grid-sm opacity-20 pointer-events-none" />

                <div className="relative z-10 w-[82%] max-w-[285px]">
                  <Image
                    src="/assets/po_rosel_suit.png"
                    alt={ROZEL_CONFIG.name}
                    width={260}
                    height={400}
                    priority
                    className="w-full h-auto object-contain object-center filter contrast-[.96] brightness-[1.5] saturate-[.45] grayscale-[35%] transition-all duration-300 group-hover:scale-[1.015] group-hover:brightness-[1.58] [mask-image:linear-gradient(to_top,transparent_0%,black_14%)]"
                  />
                </div>

                {/* Floating Micro Badge */}
                <div className="absolute z-20 bottom-3.5 left-3.5 px-3 py-1.5 bg-[#0B0D0E]/85 backdrop-blur-md border border-border rounded text-[8.5px] font-label font-bold uppercase tracking-widest text-text-primary flex items-center gap-2">
                  <span className="text-accent">✦</span>
                  <span>CREATIVE TECHNOLOGIST</span>
                </div>
              </div>

              {/* Portrait Footer */}
              <div className="grid grid-cols-2 gap-3 mt-3 pt-3 border-t border-border text-[9px] font-label uppercase tracking-wider">
                <div>
                  <small className="block text-text-secondary text-[8px] mb-0.5">SPECIALIZATION</small>
                  <strong className="text-text-primary font-bold">CREATIVE + IT SYSTEMS</strong>
                </div>
                <div className="text-right">
                  <small className="block text-text-secondary text-[8px] mb-0.5">EXPERIENCE</small>
                  <strong className="text-text-primary font-bold">MULTIDISCIPLINARY</strong>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Bottom Rail */}
        <div className="flex items-center justify-between gap-6 pt-6 border-t border-border text-[10px] font-label uppercase tracking-widest text-text-secondary">
          <a href="#about" className="flex items-center gap-2.5 hover:text-accent transition-colors">
            <span className="relative w-3.5 h-5 border-[1.5px] border-current rounded-full flex items-start justify-center p-1">
              <span className="w-0.5 h-1 bg-accent rounded-full animate-scroll-wheel" />
            </span>
            <span className="font-bold">SCROLL TO EXPLORE</span>
          </a>

          <div className="hidden sm:flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <span className="text-accent text-[8px]">■</span> 4 CORE DISCIPLINES
            </span>
            <span className="flex items-center gap-1.5">
              <span className="text-accent text-[8px]">■</span> PRODUCTION GRADE
            </span>
            <span className="flex items-center gap-1.5">
              <span className="text-accent text-[8px]">■</span> HIGH-CONTRAST UI
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
