"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { FEATURED_PROJECT } from "@/data/projects";
import { ArrowDownRight, ArrowUpRight, AudioWaveform, Clapperboard, Cpu, Layers, Volume2 } from "lucide-react";

const STAGE_ICONS = [<Layers size={17} key="0" />, <Cpu size={17} key="1" />, <Volume2 size={17} key="2" />, <Clapperboard size={17} key="3" />];

/**
 * Section 03 companion — the featured AI architecture showcase.
 * Reads its pipeline directly from FEATURED_PROJECT.caseStudy so the card,
 * the projects grid and /projects/[slug] can never disagree.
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
    }, 3200);
    return () => clearInterval(id);
  }, [autoPlay, pipeline.length]);

  const selectStage = (index: number) => {
    setAutoPlay(false);
    setActiveStage(index);
  };

  return (
    <section
      id="ai-showcase"
      className="py-16 sm:py-24 lg:py-28 border-t border-border bg-surface relative overflow-hidden"
    >
      {/* ambient depth behind the featured architecture card */}
      <div
        aria-hidden="true"
        className="ambient-glow ambient-glow-lime blur-3xl opacity-15 w-[620px] h-[620px] top-[10%] right-[-12%]"
      />
      <div
        aria-hidden="true"
        className="ambient-glow ambient-glow-emerald blur-3xl opacity-15 w-[420px] h-[420px] bottom-[-10%] left-[-8%]"
      />
      <div className="absolute inset-0 bg-tech-grid opacity-[0.07] pointer-events-none" />

      <div className="relative z-10 max-w-shell mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left narrative */}
          <div className="lg:col-span-5 flex flex-col">
            <span className="flex items-center gap-2.5 font-label text-[11px] font-semibold uppercase tracking-[0.22em] text-text-secondary mb-5">
              <span className="text-accent font-bold tabular-nums">03.1</span>
              <span aria-hidden="true" className="h-px w-6 bg-accent/60" />
              <span>Featured AI Build</span>
            </span>

            {/* status badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 rounded glass-chip border-[var(--glass-border-hover)] text-[10px] font-label font-bold uppercase tracking-widest text-accent w-fit">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent" />
              </span>
              <span>{FEATURED_PROJECT.statusBadge}</span>
            </div>

            <h2 className="font-display font-bold text-4xl sm:text-5xl uppercase tracking-[-0.04em] leading-[1.02] text-text-primary mb-4">
              Rzel<span className="text-accent">Dubber</span> Pro
            </h2>

            <p className="text-text-primary font-label text-lg font-medium leading-snug mb-4">
              A fully local dubbing studio: stem separation, speaker diarization, Khmer neural synthesis and auto-paced timeline composition in one desktop application.
            </p>

            <p className="text-text-secondary text-sm sm:text-base leading-relaxed mb-6">
              Every stage runs on-device through ONNX Runtime with CUDA or DirectML acceleration. Nothing is uploaded to a third-party API, and pacing is reconstructed against the original timecodes rather than the length of the translated script.
            </p>

            {/* capability list */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 mb-8">
              {(FEATURED_PROJECT.caseStudy.capabilities ?? []).slice(0, 4).map((cap) => (
                <li
                  key={cap}
                  className="flex items-start gap-2 text-[11px] font-label uppercase tracking-wide text-text-secondary leading-snug"
                >
                  <span className="mt-1.5 w-1 h-1 rounded-full bg-accent shrink-0" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>

            {/* metric rail */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-8">
              {(FEATURED_PROJECT.metrics ?? []).map((m) => (
                <div key={m.label} className="p-3 rounded glass-chip">
                  <small className="block text-[8.5px] font-label uppercase tracking-wider text-text-secondary mb-1">
                    {m.label}
                  </small>
                  <strong className="text-[10px] text-text-primary font-label uppercase leading-tight block">
                    {m.value}
                  </strong>
                </div>
              ))}
            </div>

            <div className="flex items-center flex-wrap gap-3">
              <Link
                href={`/projects/${FEATURED_PROJECT.slug}`}
                className="h-11 px-5 rounded bg-accent text-black font-label text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 hover:bg-accent-hover transition-colors"
              >
                <span>Read the Case Study</span>
                <ArrowUpRight size={14} />
              </Link>
              <a
                href="#projects"
                className="h-11 px-5 rounded glass-panel glass-panel-hover text-text-primary font-label text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
              >
                <ArrowDownRight size={14} />
                <span>All Projects</span>
              </a>
            </div>
          </div>

          {/* Right — interactive architecture diagram */}
          <div className="lg:col-span-7">
            <div className="relative rounded glass-deep p-5 sm:p-8 overflow-hidden">
              {/* sweeping signal line */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[var(--accent)]/12 to-transparent animate-signal-sweep pointer-events-none"
              />

              <div className="relative flex items-center justify-between gap-3 pb-4 mb-6 border-b border-border text-[10px] font-mono uppercase tracking-widest text-text-secondary">
                <span className="flex items-center gap-2 text-text-primary font-bold">
                  <AudioWaveform size={13} className="text-accent" />
                  SYSTEM ARCHITECTURE // RZELDUBBER PRO
                </span>
                <span className="text-accent font-bold shrink-0">PIPELINE v4</span>
              </div>

              {/* stage rail */}
              <div className="relative flex items-center gap-1.5 mb-6" role="tablist" aria-label="Pipeline stages">
                {pipeline.map((stage, i) => (
                  <React.Fragment key={stage.step}>
                    <button
                      role="tab"
                      aria-selected={activeStage === i}
                      onClick={() => selectStage(i)}
                      className={`flex-1 h-1.5 rounded-full transition-all duration-300 ${
                        activeStage === i ? "bg-accent shadow-[0_0_12px_var(--accent-glow)]" : "bg-border hover:bg-text-secondary"
                      }`}
                      title={`Step ${stage.step} — ${stage.title}`}
                    >
                      <span className="sr-only">{`Step ${stage.step}: ${stage.title}`}</span>
                    </button>
                    {i < pipeline.length - 1 && (
                      <span aria-hidden="true" className="text-accent text-[9px] font-mono">›</span>
                    )}
                  </React.Fragment>
                ))}
              </div>

              {/* stacked stages */}
              <div className="relative space-y-2.5">
                {pipeline.map((stage, i) => {
                  const isActive = activeStage === i;
                  return (
                    <React.Fragment key={stage.step}>
                      <button
                        onClick={() => selectStage(i)}
                        aria-expanded={isActive}
                        className={`w-full text-left p-4 rounded border transition-all duration-300 ${
                          isActive
                            ? "glass-accent"
                            : "glass-chip hover:border-[var(--glass-border-hover)]"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-9 h-9 rounded flex items-center justify-center shrink-0 transition-colors ${
                              isActive ? "bg-accent text-black" : "bg-surface border border-border text-accent"
                            }`}
                          >
                            {STAGE_ICONS[i % STAGE_ICONS.length]}
                          </div>

                          <div className="min-w-0 flex-1">
                            <span className="text-[9px] font-mono text-accent uppercase block font-bold tracking-widest">
                              STEP {stage.step}
                            </span>
                            <strong className="text-text-primary text-sm font-label uppercase block truncate">
                              {stage.title}
                            </strong>
                            <span className="text-xs text-text-secondary block truncate">
                              {stage.engine}
                            </span>
                          </div>

                          <span className="hidden sm:inline font-mono text-[9px] text-text-secondary uppercase shrink-0 max-w-[120px] text-right leading-tight">
                            {stage.badge}
                          </span>
                        </div>

                        {/* expandable detail */}
                        <div
                          className={`grid transition-all duration-300 ease-out ${
                            isActive ? "grid-rows-[1fr] mt-3 opacity-100" : "grid-rows-[0fr] opacity-0"
                          }`}
                        >
                          <div className="overflow-hidden">
                            <p className="text-xs text-text-secondary leading-relaxed pt-3 border-t border-[var(--glass-border-hover)]/30">
                              {stage.detail}
                            </p>
                          </div>
                        </div>
                      </button>

                      {/* connector */}
                      {i < pipeline.length - 1 && (
                        <div className="flex justify-center py-0.5" aria-hidden="true">
                          <svg width="16" height="18" viewBox="0 0 16 18" className="overflow-visible">
                            <line
                              x1="8"
                              y1="0"
                              x2="8"
                              y2="14"
                              stroke="var(--accent)"
                              strokeWidth="1.5"
                              className={isActive ? "animate-dash-flow" : ""}
                              opacity={isActive ? 0.9 : 0.35}
                            />
                            <path d="M 4 12 L 8 17 L 12 12" fill="none" stroke="var(--accent)" strokeWidth="1.5" opacity={isActive ? 0.9 : 0.35} />
                          </svg>
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>

              {/* footer rail */}
              <div className="flex items-center justify-between gap-3 mt-6 pt-4 border-t border-border text-[9px] font-label uppercase tracking-widest text-text-secondary">
                <span className="flex items-center gap-1.5">
                  <span className={`w-1.5 h-1.5 rounded-full ${autoPlay ? "bg-accent animate-pulse" : "bg-text-secondary"}`} />
                  {autoPlay ? "Auto-cycling stages" : "Manual inspection"}
                </span>
                <span className="tabular-nums text-accent font-bold">
                  {String(activeStage + 1).padStart(2, "0")} / {String(pipeline.length).padStart(2, "0")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
