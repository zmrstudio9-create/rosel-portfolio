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
      className="relative flex items-center overflow-hidden pt-24 pb-10 lg:min-h-[calc(100vh-1rem)]"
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

      <div className="relative z-10 mx-auto w-full max-w-shell px-5 sm:px-8 lg:px-12">
        <motion.div
          initial="hidden"
          animate="show"
          variants={list}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
        >
          {/* ---------------------------------------------- */}
          {/* Left column: status, headline, bio, pills, CTAs */}
          {/* ---------------------------------------------- */}
          <div className="flex flex-col lg:col-span-7">
            {/* Chapter marker + floating availability pill */}
            <div className="flex flex-wrap items-center gap-2.5">
              <motion.span
                variants={rise}
                custom={0}
                className="inline-flex items-center gap-2.5 rounded-full border border-[var(--glass-border)] bg-[var(--glass-fill-pill)] px-3.5 py-1.5 shadow-[inset_0_1px_0_0_var(--glass-spec)] backdrop-blur-xl backdrop-saturate-150"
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
                className="liquid-glass-pill inline-flex items-center gap-2 px-3.5 py-1.5 text-[12px] font-medium tracking-tight text-text-primary"
              >
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
                </span>
                <span>{statusPillText()}</span>
                <MapPin size={13} className="hidden text-accent sm:inline" aria-hidden="true" />
              </motion.span>
            </div>

            {/* Gradient headline */}
            <motion.h1
              variants={rise}
              custom={2}
              className="mt-5 text-balance text-[clamp(2rem,3.9vw,3.45rem)] font-extrabold leading-[1.06] tracking-tight text-text-primary"
            >
              Designing <span className="tahoe-gradient-text">Visual Systems.</span>{" "}
              Engineering <span className="tahoe-gradient-text">Intelligent Software.</span>
            </motion.h1>

            {/* Bio */}
            <motion.p
              variants={rise}
              custom={3}
              className="mt-4 max-w-[580px] text-[15px] leading-relaxed text-text-secondary sm:text-[16px]"
            >
              {ROZEL_CONFIG.heroSubcopy}
            </motion.p>

            {/* 2x2 capability pills */}
            <motion.div
              variants={rise}
              custom={4}
              className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-xl"
              aria-label="Practice pillars"
            >
              {ROZEL_CONFIG.practicePillars.map((pillar) => (
                <div
                  key={pillar.label}
                  className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/80 px-3.5 py-2.5 text-slate-800 backdrop-blur-md transition-colors hover:border-sky-400/50 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-100 dark:hover:border-white/25"
                >
                  <span className="h-2 w-2 shrink-0 rounded-full bg-accent shadow-[0_0_8px_var(--accent-glow)]" />
                  <div className="min-w-0 flex flex-col leading-tight">
                    <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                      {pillar.label}
                    </span>
                    <span className="mt-0.5 truncate text-[11px] font-mono text-sky-600 dark:text-sky-400">
                      {pillar.note}
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div variants={rise} custom={5} className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="tahoe-btn inline-flex h-[46px] items-center gap-2 px-6 text-[13.5px] font-semibold tracking-tight"
              >
                <span>Explore Projects</span>
                <ArrowDownRight size={16} />
              </a>

              <a
                href="#about"
                className="liquid-glass-pill inline-flex h-[46px] items-center gap-2 px-6 text-[13.5px] font-semibold tracking-tight text-text-primary hover:-translate-y-0.5"
              >
                <span>About Me</span>
              </a>

              <a
                href={ROZEL_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-glass-pill inline-flex h-[46px] items-center gap-2 px-5 text-[13.5px] font-semibold tracking-tight text-text-primary hover:-translate-y-0.5"
              >
                <Github size={16} />
                <span>GitHub</span>
                <ArrowUpRight size={13} className="text-text-secondary" />
              </a>
            </motion.div>

            {/* System metadata telemetry strip */}
            <motion.div
              variants={rise}
              custom={6}
              className="mt-7 border-t border-[var(--border)] pt-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-text-secondary"
            >
              SIEM REAP, CAMBODIA // ASIA/PHNOM_PENH (GMT+7) // BUILD RZ-2026
            </motion.div>
          </div>

          {/* ---------------------------------------------- */}
          {/* Right column: Tahoe ID Profile Card             */}
          {/* ---------------------------------------------- */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, ease: EASE, delay: 0.18 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="group relative w-full max-w-[370px] xl:max-w-[390px]">
              <div
                aria-hidden="true"
                className="absolute -inset-5 -z-10 rounded-[36px] bg-[radial-gradient(circle_at_50%_20%,var(--accent-glow),transparent_65%)] opacity-55 blur-2xl transition-opacity duration-700 group-hover:opacity-100"
              />

              <div className="w-full rounded-[28px] p-3.5 transition-all duration-500 bg-white/75 backdrop-blur-2xl border border-white/90 shadow-[0_24px_50px_-12px_rgba(14,165,233,0.18),inset_0_1px_0_0_rgba(255,255,255,1)] dark:bg-white/[0.04] dark:backdrop-blur-2xl dark:border-white/15 dark:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.65),inset_0_1px_0_0_rgba(255,255,255,0.2)] group-hover:-translate-y-1">
                {/* Top card header */}
                <div className="flex items-center justify-between px-2 pb-2.5 text-[11px] font-mono tracking-wider">
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.85)]" />
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      ID // {ROZEL_CONFIG.name}
                    </span>
                  </span>
                  <span className="text-slate-400 dark:text-slate-500">FIG. 01.1 • KH</span>
                </div>

                {/* Full-bleed portrait container */}
                <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-[20px] border border-sky-500/20 dark:border-white/10">
                  <Image
                    src={ROZEL_CONFIG.profileImage}
                    alt={`${ROZEL_CONFIG.name} — ${ROZEL_CONFIG.roleShort}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 390px"
                    className="h-full w-full object-cover object-[50%_18%] brightness-[1.02] contrast-[1.04] transition-transform duration-700 group-hover:scale-[1.03]"
                  />

                  {/* Subtle bottom-only gradient scrim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent"
                  />

                  {/* Floating glass badge */}
                  <span className="absolute bottom-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-slate-950/55 backdrop-blur-md border border-white/25 px-3.5 py-1.5 text-xs font-medium text-white shadow-lg">
                    ✦ Creative Technologist
                  </span>
                </div>

                {/* Card footer strip */}
                <div className="flex items-center justify-between pt-3 px-2 text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <span className="truncate">Design • AI • Web • Infra</span>
                  <span className="truncate text-right">Siem Reap, KH</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
