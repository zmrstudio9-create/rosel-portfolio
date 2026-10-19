"use client";

import React, { useState } from "react";
import { EXPERTISE_AREAS } from "@/data/expertise";
import { Palette, Bot, Code2, Network, ArrowUpRight } from "lucide-react";

const ICON_MAP: Record<string, React.ReactNode> = {
  "creative-design": <Palette size={26} />,
  "ai-engineering": <Bot size={26} />,
  "web-development": <Code2 size={26} />,
  "networking-it": <Network size={26} />,
};

export function Expertise() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="expertise" className="py-16 sm:py-24 lg:py-28 border-t border-border bg-[#0B0D0E]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <span className="text-text-secondary font-label text-xs uppercase tracking-widest font-semibold block mb-4">
              02 / Expertise
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl uppercase tracking-[-0.04em] leading-[1.02] text-text-primary">
              Creative range.<br />
              <span className="text-accent">Technical depth.</span>
            </h2>
          </div>
          <p className="max-w-md text-text-secondary text-base leading-relaxed">
            Four interconnected disciplines shape how I conceptualize, design visual systems, and architect digital infrastructure.
          </p>
        </div>

        {/* Responsive Bento Grid (4 cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {EXPERTISE_AREAS.map((area, idx) => {
            const isHovered = hoveredIndex === idx;
            const isFirst = idx === 0;

            return (
              <div
                key={area.id}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`relative p-8 rounded border transition-all duration-300 flex flex-col justify-between min-h-[460px] group ${
                  isHovered || (hoveredIndex === null && isFirst)
                    ? "bg-accent text-black border-accent shadow-[0_0_40px_rgba(217,255,0,0.2)]"
                    : "bg-surface text-text-primary border-border hover:border-accent/40"
                }`}
              >
                {/* Card Top */}
                <div>
                  <div className="flex items-center justify-between pb-6 border-b border-current/20">
                    <span className="font-mono text-xs font-bold uppercase tracking-widest opacity-70">
                      {area.index}
                    </span>
                    <div className="w-12 h-12 rounded border border-current flex items-center justify-center">
                      {ICON_MAP[area.id]}
                    </div>
                  </div>

                  <h3 className="font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-tight leading-none mt-8 mb-4">
                    {area.title}
                  </h3>

                  <p className="text-sm opacity-80 leading-relaxed font-body">
                    {area.description}
                  </p>
                </div>

                {/* Card Bottom / Skills */}
                <div className="pt-8 border-t border-current/20 mt-8">
                  <span className="block text-[10px] font-label font-bold uppercase tracking-wider mb-3 opacity-60">
                    Core Capabilities
                  </span>
                  <ul className="flex flex-col gap-2 text-xs font-label uppercase tracking-wider font-semibold">
                    {area.skills.map((skill) => (
                      <li key={skill} className="flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-current opacity-70" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
