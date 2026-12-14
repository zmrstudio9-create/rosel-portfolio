"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { BrainCircuit, Code2, Network, Palette, Sparkles } from "lucide-react";
import { EXPERTISE_AREAS, EXPERTISE_TOOLCHAIN } from "@/data/expertise";
import { SectionHeading } from "@/components/ui/SectionHeading";

const ICON_MAP: Record<string, React.ReactNode> = {
  "creative-design": <Palette size={20} strokeWidth={1.8} />,
  "ai-engineering": <BrainCircuit size={20} strokeWidth={1.8} />,
  "web-development": <Code2 size={20} strokeWidth={1.8} />,
  "networking-it": <Network size={20} strokeWidth={1.8} />,
};

export function Expertise() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [focused, setFocused] = useState<number>(0);

  const isLit = (idx: number) => (hovered !== null ? hovered === idx : idx === focused);

  return (
    <section
      id="expertise"
      className="relative overflow-x-clip border-t border-[var(--border-subtle)] py-20 sm:py-24 lg:py-28"
    >
      {/* section light pool */}
      <div
        aria-hidden="true"
        className="ambient-glow ambient-glow-cobalt pointer-events-none blur-3xl h-[520px] w-[520px] right-[-10%] top-6 opacity-15"
      />

      <div className="relative z-10 mx-auto max-w-shell px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="expertise"
          title={
            <>
              Creative range,{" "}
              <span className="tahoe-gradient-text">technical depth.</span>
            </>
          }
          lead="Four interconnected pillars shape how I design visual systems, build local AI tooling, ship web products and administer infrastructure."
        />

        {/* Four liquid glass pillars */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {EXPERTISE_AREAS.map((area, idx) => {
            const lit = isLit(idx);
            return (
              <motion.article
                key={area.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => setHovered(idx)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setFocused(idx)}
                onClick={() => setFocused(idx)}
                tabIndex={0}
                className={`liquid-glass hover-lift group relative flex min-h-[480px] flex-col justify-between rounded-[28px] p-6 outline-none sm:p-7 ${
                  lit ? "!border-[var(--glass-border-hover)]" : ""
                }`}
              >
                {/* interior gradient wash when lit */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 rounded-[28px] bg-[image:var(--accent-gradient)] transition-opacity duration-500 ${
                    lit ? "opacity-[0.09]" : "opacity-0"
                  }`}
                />
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-16 left-1/2 h-32 w-32 -translate-x-1/2 rounded-full bg-accent blur-3xl transition-opacity duration-500 ${
                    lit ? "opacity-25" : "opacity-0"
                  }`}
                />

                <div className="relative">
                  {/* index + glowing icon badge */}
                  <div className="mb-7 flex items-center justify-between border-b border-[var(--border)] pb-5">
                    <span className="font-label text-[11px] font-bold uppercase tracking-[0.18em] text-text-secondary tabular-nums">
                      {area.index}
                    </span>
                    <span
                      className={`relative grid h-12 w-12 place-items-center rounded-full text-white transition-all duration-500 ${
                        lit ? "scale-105" : ""
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-[image:var(--accent-gradient)] opacity-90 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.45)]"
                      />
                      <span
                        aria-hidden="true"
                        className={`absolute -inset-1 rounded-full bg-accent blur-md transition-opacity duration-500 ${
                          lit ? "opacity-45" : "opacity-15"
                        }`}
                      />
                      <span className="relative">{ICON_MAP[area.id]}</span>
                    </span>
                  </div>

                  <h3 className="text-[20px] font-bold leading-snug tracking-tight text-text-primary sm:text-[22px]">
                    {area.title}
                  </h3>

                  <p className="mt-3 text-[13.5px] leading-relaxed text-text-secondary">
                    {area.description}
                  </p>
                </div>

                <div className="relative mt-7 space-y-4 border-t border-[var(--border)] pt-6">
                  <span className="flex items-center gap-2 font-label text-[10px] font-semibold uppercase tracking-[0.16em] text-text-secondary">
                    <Sparkles size={12} className="text-accent" />
                    Core capabilities
                  </span>

                  <ul className="space-y-2 text-[12.5px] leading-snug text-text-primary/90">
                    {area.skills.map((skill) => (
                      <li key={skill} className="flex items-start gap-2.5">
                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent shadow-[0_0_8px_var(--accent-glow)]" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>

                  {/* toolchain chips */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {(EXPERTISE_TOOLCHAIN[area.id] ?? []).map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full border border-[var(--border)] bg-[var(--glass-chip-bg)] px-2.5 py-1 font-label text-[9.5px] uppercase tracking-[0.1em] text-text-secondary"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Footnote rail */}
        <p className="mt-8 text-[13px] text-text-secondary">
          Each pillar maps to shipped work —{" "}
          <span className="font-label text-[11px] uppercase tracking-[0.14em] text-accent">
            {EXPERTISE_AREAS.length} disciplines · 04 toolchains · 00 placeholder claims
          </span>
        </p>
      </div>
    </section>
  );
}
