"use client";

import React, { useState } from "react";
import { EXPERTISE_AREAS, EXPERTISE_TOOLCHAIN } from "@/data/expertise";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Palette, BrainCircuit, Code2, Network } from "lucide-react";

const ICON_MAP: Record<string, React.ReactNode> = {
  "creative-design": <Palette size={24} />,
  "ai-engineering": <BrainCircuit size={24} />,
  "web-development": <Code2 size={24} />,
  "networking-it": <Network size={24} />,
};

export function Expertise() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section id="expertise" className="py-16 sm:py-24 lg:py-28 border-t border-border overflow-x-clip bg-background relative">
      <div
        aria-hidden="true"
        className="ambient-glow ambient-glow-emerald blur-3xl opacity-15 w-[520px] h-[520px] top-10 right-[-8%]"
      />

      <div className="relative z-10 max-w-shell mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="expertise"
          title={
            <>
              Creative range.<br />
              <span className="text-accent">Technical depth.</span>
            </>
          }
          lead="Four interconnected disciplines shape how I design visual systems, build local AI tooling, ship web products, and administer infrastructure."
        />

        {/* Bento grid — 4 pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {EXPERTISE_AREAS.map((area, idx) => {
            const isLit = hoveredIndex !== null ? hoveredIndex === idx : idx === activeIndex;

            return (
              <div
                key={area.id}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                onFocus={() => setHoveredIndex(idx)}
                onBlur={() => setHoveredIndex(null)}
                tabIndex={0}
                className={`relative p-7 rounded flex flex-col justify-between min-h-[500px] outline-none transition-all duration-300 glass-panel ${
                  isLit
                    ? "!bg-accent !border-accent text-black shadow-[0_0_45px_-12px_var(--accent-glow)]"
                    : "glass-panel-hover text-text-primary"
                }`}
              >
                {/* index rail */}
                <div>
                  <div className="flex items-center justify-between pb-6 border-b border-current/20">
                    <span className="font-mono text-xs font-bold uppercase tracking-widest opacity-70 tabular-nums">
                      {area.index}
                    </span>
                    <div className="w-11 h-11 rounded border border-current flex items-center justify-center">
                      {ICON_MAP[area.id]}
                    </div>
                  </div>

                  <h3 className="font-display font-extrabold text-xl sm:text-2xl uppercase tracking-tight leading-[1.08] mt-7 mb-4">
                    {area.title}
                  </h3>

                  <p className="text-sm opacity-80 leading-relaxed font-body">{area.description}</p>
                </div>

                <div className="pt-7 border-t border-current/20 mt-7 space-y-4">
                  <span className="block text-[10px] font-label font-bold uppercase tracking-wider opacity-60">
                    Core Capabilities
                  </span>
                  <ul className="flex flex-col gap-2 text-[11px] font-label uppercase tracking-wide font-semibold leading-snug">
                    {area.skills.map((skill) => (
                      <li key={skill} className="flex items-start gap-2">
                        <span className="mt-1 w-1 h-1 rounded-full bg-current opacity-70 shrink-0" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>

                  {/* toolchain chips */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {(EXPERTISE_TOOLCHAIN[area.id] ?? []).map((tool) => (
                      <span
                        key={tool}
                        className={`px-2 py-0.5 rounded text-[9px] font-mono uppercase tracking-wider border ${
                          isLit
                            ? "border-black/25 text-black/80"
                            : "border-current/20 opacity-70"
                        }`}
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
