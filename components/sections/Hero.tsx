"use client";

import React from "react";
import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, Github, MapPin } from "lucide-react";
import { ROZEL_CONFIG } from "@/data/config";

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] pt-24 pb-12 flex items-center overflow-hidden"
    >
      {/* Ambient depth — radial lime/emerald glow behind the portrait */}
      <div
        aria-hidden="true"
        className="ambient-glow ambient-glow-lime pointer-events-none blur-3xl opacity-15 lg:opacity-[0.18] w-[560px] h-[560px] top-[16%] right-[2%]"
      />
      <div
        aria-hidden="true"
        className="ambient-glow ambient-glow-emerald pointer-events-none blur-3xl opacity-15 w-[460px] h-[460px] bottom-[4%] left-[-6%]"
      />

      {/* Swiss technical grid backdrop */}
      <div className="absolute inset-0 bg-tech-grid opacity-20 pointer-events-none [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_20%,transparent_80%)]" />

      <div className="relative z-10 max-w-shell mx-auto px-5 sm:px-8 lg:px-12 w-full">
        {/* Topline telemetry */}
        <div className="flex items-center flex-wrap gap-x-4 gap-y-2 pb-5 border-b border-border text-[10px] font-label font-semibold uppercase tracking-widest text-text-secondary">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent shadow-[0_0_8px_var(--accent)]" />
            </span>
            <span>STATUS:</span>
            <span className="text-text-primary font-bold">{ROZEL_CONFIG.status}</span>
          </div>

          <span className="hidden sm:inline text-border">/</span>

          <div className="flex items-center gap-2">
            <MapPin size={11} className="text-accent" aria-hidden="true" />
            <span>{ROZEL_CONFIG.location.toUpperCase()}</span>
          </div>

          <span className="hidden sm:inline text-border">/</span>

          <div className="flex items-center gap-2">
            <span>COORD:</span>
            <span className="text-text-primary font-bold tabular-nums">
              {ROZEL_CONFIG.coordinates}
            </span>
          </div>

          <span className="hidden md:inline text-border">/</span>

          <div className="hidden md:flex items-center gap-2">
            <span>SYS.REF:</span>
            <span className="text-text-primary font-bold">{ROZEL_CONFIG.ref}</span>
          </div>
        </div>

        {/* Asymmetric 12-column hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center py-10 lg:py-12">
          {/* Left: typography */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 mb-6 rounded glass-chip text-[10px] font-label font-semibold uppercase tracking-widest w-fit">
              <span className="text-accent font-bold">[01]</span>
              <span className="text-text-secondary">{ROZEL_CONFIG.shortName} // CREATIVE TECHNOLOGIST</span>
            </div>

            <h1 className="font-display font-extrabold text-[clamp(2.25rem,5.2vw,5rem)] tracking-[-0.045em] leading-[1.04] uppercase text-text-primary">
              <span className="block">{ROZEL_CONFIG.headline[0]}</span>
              <span className="block">{ROZEL_CONFIG.headline[1]}</span>
              <span className="block whitespace-nowrap">
                <span className="hero-innovate">{ROZEL_CONFIG.headline[2]}</span>
              </span>
            </h1>

            <p className="mt-3 text-accent-safe font-label text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em]">
              {ROZEL_CONFIG.roleLines.join(" · ")}
            </p>

            <p className="mt-4 text-text-secondary text-base max-w-[580px] leading-[1.62]">
              {ROZEL_CONFIG.description}
            </p>

            {/* Discipline strip */}
            <div className="flex items-center flex-wrap gap-2.5 mt-6 font-label text-[10px] uppercase tracking-wider text-text-secondary">
              {[
                "Brand & Print Systems",
                "Local AI Inference",
                "Next.js & Telegram",
                "MikroTik + Windows Server",
              ].map((chip, i, arr) => (
                <React.Fragment key={chip}>
                  <span className="px-2.5 py-1 glass-chip rounded text-text-primary">{chip}</span>
                  {i < arr.length - 1 && <span className="text-accent">/</span>}
                </React.Fragment>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex items-center flex-wrap gap-3 mt-8">
              <a
                href="#projects"
                className="h-[46px] px-6 rounded bg-accent text-black font-label text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-accent-hover transition-all transform hover:-translate-y-0.5 shadow-[0_0_30px_-10px_var(--accent-glow)]"
              >
                <span>Explore My Work</span>
                <ArrowDownRight size={15} />
              </a>

              <a
                href="#about"
                className="h-[46px] px-6 rounded glass-panel glass-panel-hover text-text-primary hover:border-[var(--glass-border-hover)] font-label text-xs font-semibold uppercase tracking-wider flex items-center justify-center transition-all transform hover:-translate-y-0.5"
              >
                <span>About Me</span>
              </a>

              <a
                href={ROZEL_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-[46px] px-2 text-text-secondary hover:text-accent font-label text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 border-b border-transparent hover:border-accent transition-colors"
              >
                <Github size={16} />
                <span>GitHub Profile</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          {/* Right: ID profile card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[390px] rounded glass-deep p-3 group hover:border-[var(--glass-border-hover)] transition-colors duration-300">
              {/* corner crosshairs */}
              {["-top-1.5 -left-1.5", "-top-1.5 -right-1.5", "-bottom-1.5 -left-1.5", "-bottom-1.5 -right-1.5"].map(
                (pos) => (
                  <span
                    key={pos}
                    aria-hidden="true"
                    className={`absolute ${pos} text-accent text-xs font-bold font-mono`}
                  >
                    +
                  </span>
                )
              )}

              {/* card header */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-border text-[9px] font-label uppercase tracking-widest text-text-secondary">
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_6px_var(--accent)]" />
                  <span className="text-text-primary font-bold">ID // {ROZEL_CONFIG.name}</span>
                </div>
                <span>FIG 01.1 · SIEM REAP</span>
              </div>

              {/* portrait stage */}
              <div className="portrait-stage relative min-h-[390px] sm:min-h-[410px] flex items-end justify-center overflow-hidden rounded border border-border">
                {/* ambient radial light */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,var(--accent-glow)_0%,transparent_65%)] pointer-events-none opacity-40" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_32%,rgba(245,245,240,0.10)_0%,transparent_72%)] pointer-events-none" />
                <div className="absolute inset-0 bg-tech-grid-sm opacity-20 pointer-events-none" />

                <div className="relative z-10 w-[82%] max-w-[285px]">
                  <Image
                    src="/assets/po_rosel_suit.png"
                    alt={`${ROZEL_CONFIG.name} — ${ROZEL_CONFIG.roleShort}`}
                    width={260}
                    height={400}
                    priority
                    className="w-full h-auto object-contain object-center grayscale contrast-125 brightness-150 transition-all duration-500 ease-out group-hover:grayscale-0 group-hover:contrast-100 group-hover:scale-[1.015]"
                  />
                </div>

                {/* soft bottom fade — portrait blends into the card, no hard cut */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[var(--portrait-fade)] via-[var(--portrait-fade)]/70 to-transparent pointer-events-none z-[11]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-2 bg-gradient-to-r from-transparent via-[var(--accent)]/45 to-transparent pointer-events-none z-[12]"
                />

                {/* floating badge */}
                <div className="absolute z-20 bottom-3.5 left-3.5 px-3 py-1.5 glass-chip backdrop-blur-md rounded text-[8.5px] font-label font-bold uppercase tracking-widest text-text-primary flex items-center gap-2">
                  <span className="text-accent">✦</span>
                  <span>CREATIVE TECHNOLOGIST</span>
                </div>
                <div className="absolute z-20 bottom-3.5 right-3.5 font-mono text-[8.5px] uppercase tracking-widest text-text-secondary tabular-nums">
                  KH · {ROZEL_CONFIG.utcLabel}
                </div>
              </div>

              {/* card footer */}
              <div className="grid grid-cols-2 gap-3 mt-3 pt-3 border-t border-border text-[9px] font-label uppercase tracking-wider">
                <div>
                  <small className="block text-text-secondary text-[8px] mb-0.5">DISCIPLINES</small>
                  <strong className="text-text-primary font-bold">DESIGN · AI · WEB · NET</strong>
                </div>
                <div className="text-right">
                  <small className="block text-text-secondary text-[8px] mb-0.5">BASE</small>
                  <strong className="text-text-primary font-bold">{ROZEL_CONFIG.location}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom rail */}
        <div className="flex items-center justify-between gap-6 pt-6 border-t border-border text-[10px] font-label uppercase tracking-widest text-text-secondary">
          <a href="#about" className="flex items-center gap-2.5 hover:text-accent transition-colors">
            <span className="relative w-3.5 h-5 border-[1.5px] border-current rounded-full flex items-start justify-center p-1">
              <span className="w-0.5 h-1 bg-accent rounded-full animate-scroll-wheel" />
            </span>
            <span className="font-bold">SCROLL TO EXPLORE</span>
          </a>

          <div className="hidden sm:flex items-center gap-6">
            {[
              "4 CORE DISCIPLINES",
              "LOCAL-FIRST AI",
              "HIGH-CONTRAST UI",
            ].map((stat) => (
              <span key={stat} className="flex items-center gap-1.5">
                <span className="text-accent text-[8px]">■</span> {stat}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
