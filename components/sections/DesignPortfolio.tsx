"use client";

import React, { useState } from "react";
import { DESIGN_SHOWCASE, DESIGN_CATEGORIES } from "@/data/designWork";
import { Sparkles, Eye, ArrowUpRight } from "lucide-react";

export function DesignPortfolio() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedPreview, setSelectedPreview] = useState<typeof DESIGN_SHOWCASE[0] | null>(null);

  const filteredItems = DESIGN_SHOWCASE.filter(
    (item) => activeCategory === "All" || item.category === activeCategory
  );

  return (
    <section id="design" className="py-16 sm:py-24 lg:py-28 border-t border-border bg-[#0B0D0E]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-text-secondary font-label text-xs uppercase tracking-widest font-semibold block mb-4">
              05 / Creative Portfolio
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl uppercase tracking-[-0.04em] leading-[1.02] text-text-primary">
              Visual craft.<br />
              <span className="text-accent">Brand systems.</span>
            </h2>
          </div>
          <p className="max-w-md text-text-secondary text-base leading-relaxed">
            Curated brand identity design, editorial posters, and interface concepts. Verified design archives built for visual impact.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center flex-wrap gap-2 mb-12">
          {DESIGN_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full font-label text-xs font-bold uppercase tracking-wider transition-all ${
                  isActive
                    ? "bg-accent text-black shadow-[0_0_20px_rgba(217,255,0,0.3)]"
                    : "bg-surface border border-border text-text-secondary hover:text-text-primary hover:border-accent/40"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Editorial Design Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setSelectedPreview(item)}
              className="group cursor-pointer rounded border border-border bg-surface overflow-hidden flex flex-col justify-between transition-all duration-300 hover:border-accent/50 hover:shadow-editorial"
            >
              {/* Graphic Stage */}
              <div className="relative min-h-[260px] bg-[#121516] flex items-center justify-center p-6 overflow-hidden">
                <div className="absolute inset-0 bg-tech-grid-sm opacity-20 pointer-events-none" />

                {/* Stylized Typographic Composition */}
                <div className="relative z-10 flex flex-col items-center justify-center text-center">
                  <span className="font-display font-extrabold text-6xl tracking-tighter text-text-primary/90 transition-transform duration-500 group-hover:scale-110">
                    {item.title.substring(0, 2).toUpperCase()}
                  </span>
                  <span className="font-mono text-[9px] text-accent tracking-widest mt-2 uppercase font-bold">
                    ARCHIVE // {item.year}
                  </span>
                </div>

                <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="p-2 rounded-full bg-accent text-black flex items-center justify-center shadow-md">
                    <Eye size={14} />
                  </span>
                </div>
              </div>

              {/* Card Meta */}
              <div className="p-6">
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-text-secondary mb-2">
                  <span className="text-accent font-bold">{item.category}</span>
                  <span>{item.year}</span>
                </div>

                <h3 className="font-display font-bold text-xl uppercase tracking-tight text-text-primary group-hover:text-accent transition-colors mb-2">
                  {item.title}
                </h3>

                <p className="text-xs text-text-secondary line-clamp-2 leading-relaxed">
                  {item.description}
                </p>

                <div className="mt-4 pt-4 border-t border-border/60 flex items-center justify-between text-[10px] font-label font-semibold uppercase text-text-secondary">
                  <span>{item.status}</span>
                  <span className="text-accent flex items-center gap-1 group-hover:underline">
                    Inspect ↗
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Preview Modal */}
      {selectedPreview && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md p-4 sm:p-6 flex items-center justify-center"
          onClick={() => setSelectedPreview(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded border border-border bg-surface p-6 sm:p-8 shadow-editorial"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-border">
              <span className="font-mono text-xs text-accent uppercase font-bold tracking-widest">
                {selectedPreview.category} // {selectedPreview.year}
              </span>
              <button
                onClick={() => setSelectedPreview(null)}
                className="text-text-secondary hover:text-text-primary font-bold text-lg"
              >
                ✕
              </button>
            </div>

            <div className="h-64 rounded bg-[#0B0D0E] border border-border flex items-center justify-center mb-6 relative overflow-hidden">
              <div className="absolute inset-0 bg-tech-grid opacity-30 pointer-events-none" />
              <span className="font-display font-extrabold text-8xl text-accent tracking-tighter">
                {selectedPreview.title.substring(0, 2).toUpperCase()}
              </span>
            </div>

            <h3 className="font-display font-extrabold text-3xl uppercase tracking-tight text-text-primary mb-3">
              {selectedPreview.title}
            </h3>

            <p className="text-sm text-text-secondary leading-relaxed mb-6">
              {selectedPreview.description}
            </p>

            <div className="p-3 rounded bg-surface-card border border-border flex items-center justify-between text-xs font-label">
              <span className="text-text-secondary">
                Archive Reference: <strong className="text-text-primary">{selectedPreview.status}</strong>
              </span>
              <button
                onClick={() => setSelectedPreview(null)}
                className="px-4 py-1.5 rounded bg-accent text-black font-bold uppercase tracking-wider text-xs"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
