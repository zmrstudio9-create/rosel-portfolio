"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Github, MapPin } from "lucide-react";
import { ROZEL_CONFIG, SECTION_LINKS, statusPillText } from "@/data/config";

/** Shared easing curve (typed as a tuple so framer-motion accepts it). */
const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const rise = {
  hidden: { opacity: 0, y: 18 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE, delay: i * 0.08 },
  }),
};

const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

export function Hero() {
  const about = SECTION_LINKS.find((link) => link.id === "about");

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16 sm:pt-32"
    >
      {/* Local Tahoe light pools layered over the global mesh */}
      <div
        aria-hidden="true"
        className="ambient-glow ambient-glow-cyan pointer-events-none blur-3xl h-[560px] w-[560px] right-[1%] top-[12%] opacity-15"
      />
      <div
        aria-hidden="true"
        className="ambient-glow ambient-glow-emerald pointer-events-none blur-3xl h-[460px] w-[460px] bottom-[4%] left-[-6%] opacity-15"
      />

      <div className="relative z-10 mx-auto w-full max-w-shell px-5 py-8 sm:px-8 lg:px-12 lg:py-10">
        <motion.div initial="hidden" animate="show" variants={list}>
          {/* ---------------------------------------------- */}
          {/* Chapter marker + floating availability pill     */}
          {/* ---------------------------------------------- */}
          <div className="flex flex-wrap items-center gap-3">
            <motion.span
              variants={rise}
              custom={0}
              className="inline-flex items-center gap-2.5 rounded-full border border-[var(--glass-border)] bg-[var(--glass-fill-pill)] px-3.5 py-2 shadow-[inset_0_1px_0_0_var(--glass-spec)] backdrop-blur-xl backdrop-saturate-150"
            >
              <span className="font-label text-[10px] font-bold tabular-nums tracking-[0.12em] text-accent">
                {about?.num ?? "01"}
              </span>
              <span aria-hidden="true" className="h-3 w-px bg-[var(--border-strong)]" />
              <span className="font-label text-[10px] uppercase tracking-[0.16em] text-text-secondary">
                {about?.label ?? "About"}
              </span>
            </motion.span>

            <motion.span
              variants={rise}
              custom={1}
              className="liquid-glass-pill inline-flex items-center gap-2.5 px-4 py-2 text-[12.5px] font-medium tracking-tight text-text-primary"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
              </span>
              <span>{statusPillText()}</span>
              <MapPin size={13} className="hidden text-accent sm:inline" aria-hidden="true" />
            </motion.span>
          </div>

          {/* ---------------------------------------------- */}
          {/* Full-width gradient headline                    */}
          {/* ---------------------------------------------- */}
          <motion.h1
            variants={rise}
            custom={2}
            className="mt-7 max-w-[1100px] text-balance text-[clamp(2rem,4.9vw,3.9rem)] font-extrabold leading-[1.07] tracking-tight text-text-primary"
          >
            Designing <span className="tahoe-gradient-text">Visual Systems.</span>{" "}
            Engineering <span className="tahoe-gradient-text">Intelligent Software.</span>
          </motion.h1>

          {/* ---------------------------------------------- */}
          {/* Two columns: copy + CTAs / Tahoe ID frame       */}
          {/* ---------------------------------------------- */}
          <div className="mt-10 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="flex flex-col lg:col-span-7">
              <motion.p
                variants={rise}
                custom={3}
                className="max-w-[600px] text-[15px] leading-relaxed text-text-secondary sm:text-[16.5px]"
              >
                {ROZEL_CONFIG.heroSubcopy}
              </motion.p>

              {/* Four practice pillars */}
              <motion.div
                variants={rise}
                custom={4}
                className="mt-7 flex flex-wrap gap-2.5"
                aria-label="Practice pillars"
              >
                {ROZEL_CONFIG.practicePillars.map((pillar) => (
                  <span
                    key={pillar.label}
                    className="liquid-glass-pill inline-flex items-center gap-2 px-3.5 py-2 text-[12.5px] font-medium tracking-tight text-text-primary"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--accent-glow)]" />
                    {pillar.label}
                    <span className="hidden font-label text-[9px] uppercase tracking-[0.14em] text-text-secondary sm:inline">
                      {pillar.note}
                    </span>
                  </span>
                ))}
              </motion.div>

              {/* CTAs */}
              <motion.div variants={rise} custom={5} className="mt-9 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="tahoe-btn inline-flex h-[50px] items-center gap-2 px-6 text-[13.5px] font-semibold tracking-tight"
                >
                  <span>Explore Projects</span>
                  <ArrowDownRight size={16} />
                </a>

                <a
                  href="#about"
                  className="liquid-glass-pill inline-flex h-[50px] items-center gap-2 px-6 text-[13.5px] font-semibold tracking-tight text-text-primary hover:-translate-y-0.5"
                >
                  <span>About Me</span>
                </a>

                <a
                  href={ROZEL_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass-pill inline-flex h-[50px] items-center gap-2 px-5 text-[13.5px] font-semibold tracking-tight text-text-primary hover:-translate-y-0.5"
                >
                  <Github size={16} />
                  <span>GitHub</span>
                  <ArrowUpRight size={13} className="text-text-secondary" />
                </a>
              </motion.div>

              {/* Telemetry rail */}
              <motion.div
                variants={rise}
                custom={6}
                className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[var(--border)] pt-5 font-label text-[10.5px] uppercase tracking-[0.16em] text-text-secondary"
              >
                <span className="tabular-nums text-text-primary">{ROZEL_CONFIG.coordinates}</span>
                <span aria-hidden="true" className="h-3 w-px bg-[var(--border-strong)]" />
                <span>
                  {ROZEL_CONFIG.timezone} · {ROZEL_CONFIG.utcLabel}
                </span>
                <span aria-hidden="true" className="hidden h-3 w-px bg-[var(--border-strong)] sm:block" />
                <span className="hidden sm:inline">{ROZEL_CONFIG.ref}</span>
              </motion.div>
            </div>

            {/* Tahoe ID glass frame */}
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
              className="flex justify-center lg:col-span-5"
            >
              <div className="group relative w-full max-w-[420px]">
                <div
                  aria-hidden="true"
                  className="absolute -inset-6 -z-10 rounded-[44px] bg-[radial-gradient(circle_at_50%_20%,var(--accent-glow),transparent_65%)] opacity-60 blur-2xl transition-opacity duration-700 group-hover:opacity-100"
                />

                <div className="liquid-glass liquid-rim rounded-[32px] p-3 transition-transform duration-500 group-hover:-translate-y-1">
                  {/* card header */}
                  <div className="mb-3 flex items-center justify-between border-b border-[var(--border)] px-1.5 pb-3 font-label text-[10px] uppercase tracking-[0.16em] text-text-secondary">
                    <span className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--accent-glow)]" />
                      <span className="font-semibold text-text-primary">ID // {ROZEL_CONFIG.name}</span>
                    </span>
                    <span>Fig 01.1</span>
                  </div>

                  {/* portrait stage */}
                  <div className="portrait-stage relative flex min-h-[420px] items-end justify-center overflow-hidden rounded-[24px] border border-white/[0.08] sm:min-h-[460px]">
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_22%,rgba(56,189,248,0.28)_0%,transparent_60%)]" />
                    <div className="pointer-events-none absolute inset-0 bg-tech-grid-sm opacity-30" />

                    <div className="relative z-10 w-[84%] max-w-[300px]">
                      <Image
                        src="/assets/po_rosel_suit.png"
                        alt={`${ROZEL_CONFIG.name} — ${ROZEL_CONFIG.roleShort}`}
                        width={260}
                        height={400}
                        priority
                        className="h-auto w-full object-contain object-center grayscale contrast-115 brightness-125 transition-all duration-700 ease-out group-hover:grayscale-0 group-hover:contrast-100 group-hover:brightness-110 group-hover:scale-[1.015]"
                      />
                    </div>

                    {/* soft bottom vignette fade */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 z-[11] h-36 bg-gradient-to-t from-[var(--portrait-fade)] via-[var(--portrait-fade)]/70 to-transparent"
                    />

                    {/* floating glass status pill */}
                    <div className="absolute inset-x-4 bottom-4 z-20 flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.14] px-3 py-1.5 text-[11.5px] font-medium tracking-tight text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.3)] backdrop-blur-xl">
                        <span className="h-1.5 w-1.5 rounded-full bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.85)]" />
                        Creative Technologist
                      </span>
                      <span className="rounded-full border border-white/15 bg-black/30 px-2.5 py-1 font-label text-[9px] uppercase tracking-[0.14em] text-white/80 backdrop-blur-md">
                        KH · {ROZEL_CONFIG.utcLabel}
                      </span>
                    </div>
                  </div>

                  {/* card footer */}
                  <div className="mt-3 grid grid-cols-2 gap-3 border-t border-[var(--border)] px-1.5 pt-3">
                    <div>
                      <small className="mb-0.5 block font-label text-[9px] uppercase tracking-[0.14em] text-text-secondary">
                        Disciplines
                      </small>
                      <strong className="text-[12.5px] font-semibold tracking-tight text-text-primary">
                        Design · AI · Web · Net
                      </strong>
                    </div>
                    <div className="text-right">
                      <small className="mb-0.5 block font-label text-[9px] uppercase tracking-[0.14em] text-text-secondary">
                        Based in
                      </small>
                      <strong className="text-[12.5px] font-semibold tracking-tight text-text-primary">
                        {ROZEL_CONFIG.location}
                      </strong>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom rail */}
          <div className="mt-10 flex items-center justify-between gap-6 border-t border-[var(--border)] pt-6 font-label text-[10.5px] uppercase tracking-[0.16em] text-text-secondary">
            <a href="#about" className="flex items-center gap-2.5 transition-colors hover:text-accent">
              <span className="relative flex h-5 w-3.5 items-start justify-center rounded-full border-[1.5px] border-current p-1">
                <span className="h-1 w-0.5 animate-scroll-wheel rounded-full bg-accent" />
              </span>
              <span className="font-semibold">Scroll to explore</span>
            </a>

            <div className="hidden items-center gap-5 sm:flex">
              <span>Four core disciplines</span>
              <span aria-hidden="true" className="h-3 w-px bg-[var(--border-strong)]" />
              <span>Local-first AI</span>
              <span aria-hidden="true" className="h-3 w-px bg-[var(--border-strong)]" />
              <span>Tahoe glass system</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
