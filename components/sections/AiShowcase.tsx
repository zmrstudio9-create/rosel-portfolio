"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FEATURED_PROJECT } from "@/data/projects";
import {
  ArrowDownRight,
  ArrowUpRight,
  AudioWaveform,
  Clapperboard,
  Cpu,
  Layers,
  Volume2,
} from "lucide-react";

const STAGE_ICONS = [
  <Layers key="0" size={18} strokeWidth={1.8} />,
  <Cpu key="1" size={18} strokeWidth={1.8} />,
  <Volume2 key="2" size={18} strokeWidth={1.8} />,
  <Clapperboard key="3" size={18} strokeWidth={1.8} />,
];

/**
 * Section 03 companion — the featured RzelDubber Pro architecture showcase.
 * Reads its pipeline from FEATURED_PROJECT.caseStudy so this panel, the project
 * grid and /projects/[slug] can never disagree.
 */
export function AiShowcase() {
  const pipeline = FEATURED_PROJECT.caseStudy.pipeline ?? [];
  const [activeStage, setActiveStage] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  // Rotate stages until the visitor takes control.
  useEffect(() => {
    if (!autoPlay || pipeline.length === 0) return;
    const id = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % pipeline.length);
    }, 3600);
    return () => clearInterval(id);
  }, [autoPlay, pipeline.length]);

  const selectStage = (index: number) => {
    setAutoPlay(false);
    setActiveStage(index);
  };

  return (
    <section
      id="ai-showcase"
      className="relative overflow-hidden border-t border-[var(--border-subtle)] py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="ambient-glow ambient-glow-cyan pointer-events-none blur-3xl h-[620px] w-[620px] right-[-12%] top-[8%] opacity-15"
      />
      <div
        aria-hidden="true"
        className="ambient-glow ambient-glow-emerald pointer-events-none blur-3xl h-[420px] w-[420px] bottom-[-10%] left-[-8%] opacity-15"
      />

      <div className="relative z-10 mx-auto max-w-shell px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left narrative */}
          <div className="flex flex-col lg:col-span-5">
            <span className="mb-5 inline-flex items-center gap-2.5 self-start rounded-full border border-[var(--glass-border)] bg-[var(--glass-fill-pill)] px-3 py-1.5 shadow-[inset_0_1px_0_0_var(--glass-spec)] backdrop-blur-xl backdrop-saturate-150">
              <span className="font-label text-[10px] font-bold tabular-nums tracking-[0.12em] text-accent">
                03.1
              </span>
              <span aria-hidden="true" className="h-3 w-px bg-[var(--border-strong)]" />
              <span className="font-label text-[10px] uppercase tracking-[0.16em] text-text-secondary">
                Featured AI Build
              </span>
            </span>

            <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-[var(--glass-border-hover)] bg-[var(--glass-fill-pill)] px-3.5 py-1.5 backdrop-blur-xl">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              <span className="font-label text-[10px] font-semibold uppercase tracking-[0.14em] text-text-primary">
                {FEATURED_PROJECT.statusBadge}
              </span>
            </div>

            <h2 className="mb-4 text-[clamp(1.9rem,4vw,2.9rem)] font-bold leading-[1.12] tracking-tight text-text-primary">
              Rzel<span className="tahoe-gradient-text">Dubber</span> Pro
            </h2>

            <p className="mb-4 text-[16px] font-medium leading-snug tracking-tight text-text-primary">
              A fully local dubbing studio: stem separation, speaker
              diarization, Khmer neural synthesis and auto-paced timeline
              composition inside one desktop application.
            </p>

            <p className="mb-7 text-[14px] leading-relaxed text-text-secondary sm:text-[15px]">
              Every stage runs on-device through ONNX Runtime with CUDA or
              DirectML acceleration. Nothing is uploaded to a third-party API,
              and pacing is reconstructed against the original timecodes rather
              than the length of the translated script.
            </p>

            <ul className="mb-8 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {(FEATURED_PROJECT.caseStudy.capabilities ?? []).slice(0, 4).map((cap) => (
                <li
                  key={cap}
                  className="flex items-start gap-2.5 text-[12.5px] leading-snug text-text-secondary"
                >
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent shadow-[0_0_8px_var(--accent-glow)]" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>

            <div className="mb-8 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {(FEATURED_PROJECT.metrics ?? []).map((metric) => (
                <div key={metric.label} className="liquid-glass-inset rounded-2xl border border-white/10 p-3.5">
                  <small className="mb-1 block font-label text-[9px] uppercase tracking-[0.12em] text-text-secondary">
                    {metric.label}
                  </small>
                  <strong className="block text-[11.5px] font-semibold leading-snug tracking-tight text-text-primary">
                    {metric.value}
                  </strong>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={`/projects/${FEATURED_PROJECT.slug}`}
                className="tahoe-btn inline-flex h-12 items-center gap-2 px-5 text-[13px] font-semibold tracking-tight"
              >
                <span>Read the Case Study</span>
                <ArrowUpRight size={15} />
              </Link>
              <a
                href="#projects"
                className="liquid-glass-pill inline-flex h-12 items-center gap-2 px-5 text-[13px] font-semibold tracking-tight text-text-primary"
              >
                <ArrowDownRight size={15} />
                <span>All Projects</span>
              </a>
            </div>
          </div>

          {/* Right — interactive liquid glass node pipeline */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="liquid-glass-deep liquid-rim relative overflow-hidden rounded-[32px] p-5 sm:p-8"
            >
              {/* drifting specular sweep */}
              <div
                aria-hidden="true"
                className="animate-signal-sweep pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[rgba(56,189,248,0.16)] to-transparent"
              />
              <div className="pointer-events-none absolute inset-0 bg-tech-grid-sm opacity-30" />

              {/* console header */}
              <div className="relative mb-6 flex items-center justify-between gap-3 border-b border-[var(--border)] pb-4 font-label text-[10px] uppercase tracking-[0.16em] text-text-secondary">
                <span className="flex min-w-0 items-center gap-2 font-semibold text-text-primary">
                  <AudioWaveform size={14} className="shrink-0 text-accent" />
                  <span className="truncate">Pipeline // RzelDubber Pro</span>
                </span>
                <span className="hidden shrink-0 font-semibold text-accent sm:inline">
                  ONNX · CUDA / DirectML
                </span>
              </div>

              {/* stage rail */}
              <div className="relative mb-6 flex items-center gap-1.5" role="tablist" aria-label="Pipeline stages">
                {pipeline.map((stage, i) => (
                  <React.Fragment key={stage.step}>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeStage === i}
                      onClick={() => selectStage(i)}
                      title={`Stage ${stage.step} — ${stage.title}`}
                      className={`h-1.5 flex-1 overflow-hidden rounded-full transition-all duration-500 ${
                        activeStage === i
                          ? "bg-[var(--glass-active-pill)] shadow-[inset_0_0_0_1px_var(--glass-active-ring)]"
                          : "bg-[var(--border-strong)] hover:bg-[var(--glass-border-hover)]"
                      }`}
                    >
                      {activeStage === i && (
                        <motion.span
                          layoutId="pipelineRail"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="block h-full w-full rounded-full bg-[image:var(--accent-gradient)]"
                        />
                      )}
                      <span className="sr-only">{`Stage ${stage.step}: ${stage.title}`}</span>
                    </button>
                    {i < pipeline.length - 1 && (
                      <span aria-hidden="true" className="font-label text-[9px] text-text-secondary/50">
                        ›
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>

              {/* nodes */}
              <div className="relative space-y-2.5">
                {pipeline.map((stage, i) => {
                  const isActive = activeStage === i;
                  return (
                    <React.Fragment key={stage.step}>
                      <button
                        type="button"
                        onClick={() => selectStage(i)}
                        aria-expanded={isActive}
                        className={`w-full rounded-[24px] p-4 text-left transition-all duration-500 ${
                          isActive
                            ? "glass-accent"
                            : "liquid-glass-inset border border-[var(--border)] hover:border-[var(--glass-border-hover)]"
                        }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-2xl">
                            <span
                              aria-hidden="true"
                              className={`absolute inset-0 rounded-2xl bg-[image:var(--accent-gradient)] transition-opacity duration-500 ${
                                isActive ? "opacity-100 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.45)]" : "opacity-15"
                              }`}
                            />
                            <span
                              className={`relative transition-colors duration-500 ${
                                isActive ? "text-white" : "text-accent"
                              }`}
                            >
                              {STAGE_ICONS[i % STAGE_ICONS.length]}
                            </span>
                          </span>

                          <div className="min-w-0 flex-1">
                            <span className="block font-label text-[9.5px] font-bold uppercase tracking-[0.16em] text-accent tabular-nums">
                              Stage {stage.step}
                            </span>
                            <strong className="block truncate text-[15px] font-semibold tracking-tight text-text-primary">
                              {stage.title}
                            </strong>
                            <span className="block truncate font-label text-[11.5px] text-text-secondary">
                              {stage.engine}
                            </span>
                          </div>

                          <span className="hidden max-w-[132px] shrink-0 rounded-full border border-[var(--border)] bg-[var(--glass-chip-bg)] px-2.5 py-1 text-right font-label text-[9.5px] uppercase tracking-[0.1em] text-text-secondary sm:inline">
                            {stage.badge}
                          </span>
                        </div>

                        <div
                          className={`grid transition-all duration-500 ease-out ${
                            isActive ? "mt-3.5 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                          }`}
                        >
                          <div className="overflow-hidden">
                            <p className="border-t border-[var(--border)] pt-3.5 text-[13px] leading-relaxed text-text-secondary">
                              {stage.detail}
                            </p>
                          </div>
                        </div>
                      </button>

                      {/* connector */}
                      {i < pipeline.length - 1 && (
                        <div className="flex justify-center py-0.5" aria-hidden="true">
                          <svg width="16" height="20" viewBox="0 0 16 20" className="overflow-visible">
                            <line
                              x1="8"
                              y1="0"
                              x2="8"
                              y2="15"
                              stroke="var(--accent)"
                              strokeWidth="1.5"
                              className={isActive ? "animate-dash-flow" : ""}
                              opacity={isActive ? 0.9 : 0.3}
                            />
                            <path
                              d="M 4 13 L 8 18 L 12 13"
                              fill="none"
                              stroke="var(--accent)"
                              strokeWidth="1.5"
                              opacity={isActive ? 0.9 : 0.3}
                            />
                          </svg>
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>

              {/* footer rail */}
              <div className="relative mt-6 flex items-center justify-between gap-3 border-t border-[var(--border)] pt-4 font-label text-[10px] uppercase tracking-[0.14em] text-text-secondary">
                <span className="flex items-center gap-2">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      autoPlay ? "animate-pulse bg-emerald-400" : "bg-text-secondary"
                    }`}
                  />
                  {autoPlay ? "Auto-cycling stages" : "Manual inspection"}
                </span>
                <span className="font-semibold tabular-nums text-accent">
                  {String(activeStage + 1).padStart(2, "0")} / {String(pipeline.length).padStart(2, "0")}
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
