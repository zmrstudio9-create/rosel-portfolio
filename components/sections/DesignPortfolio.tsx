"use client";

import React, { useEffect, useState } from "react";
import { DESIGN_SHOWCASE, DESIGN_CATEGORIES } from "@/data/designWork";
import type { DesignItem } from "@/types";
import { DesignPreview } from "@/components/ui/DesignPreview";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Eye, Wrench, FileCheck2, X, Calendar } from "lucide-react";

export function DesignPortfolio() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedPreview, setSelectedPreview] = useState<DesignItem | null>(null);

  const filteredItems = DESIGN_SHOWCASE.filter(
    (item) => activeCategory === "All" || item.category === activeCategory
  );

  const countFor = (cat: string) =>
    cat === "All" ? DESIGN_SHOWCASE.length : DESIGN_SHOWCASE.filter((d) => d.category === cat).length;

  // Escape to close + body scroll lock for the inspect modal
  useEffect(() => {
    if (!selectedPreview) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedPreview(null);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selectedPreview]);

  return (
    <section id="design" className="py-16 sm:py-24 lg:py-28 border-t border-border overflow-x-clip bg-background relative">
      <div
        aria-hidden="true"
        className="ambient-glow ambient-glow-lime blur-3xl opacity-15 w-[500px] h-[500px] top-[20%] left-[-10%]"
      />

      <div className="relative z-10 max-w-shell mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="design"
          eyebrowLabel="Design"
          title={
            <>
              Visual craft.<br />
              <span className="text-accent">Brand systems.</span>
            </>
          }
          lead="Identity systems, Khmer-inspired monograms, press-ready poster and brochure work, motion graphics and interface design."
        />

        {/* Category filter tabs */}
        <div
          className="flex items-center gap-2 mb-10 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1"
          role="tablist"
          aria-label="Filter design archive by category"
        >
          {DESIGN_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            const count = countFor(cat);
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={isActive}
                disabled={count === 0 && cat !== "All"}
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 px-4 py-2 rounded-full font-label text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
                  isActive
                    ? "bg-accent text-black shadow-[0_0_24px_-8px_var(--accent-glow)]"
                    : count === 0 && cat !== "All"
                      ? "glass-chip text-text-secondary opacity-40 cursor-not-allowed"
                      : "glass-panel glass-panel-hover text-text-secondary hover:text-text-primary"
                }`}
              >
                {cat}
                <span className={`text-[9px] font-mono tabular-nums ${isActive ? "text-black/60" : "opacity-60"}`}>
                  {String(count).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>

        {/* Archive grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelectedPreview(item)}
              className="group text-left rounded glass-panel glass-panel-hover overflow-hidden flex flex-col transition-all duration-300"
              aria-label={`Inspect ${item.title}`}
            >
              {/* Rich visual preview container */}
              <div className="relative aspect-[16/10] overflow-hidden relative border-b border-border bg-background-elevated">
                <DesignPreview item={item} />

                {/* hover veil + inspect affordance */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                <div className="absolute bottom-3 left-3 opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-accent text-black text-[9px] font-label font-bold uppercase tracking-widest">
                    <Eye size={11} />
                    Inspect
                  </span>
                </div>
                <div className="absolute top-3 right-3 font-mono text-[9px] uppercase tracking-widest text-text-secondary/80 tabular-nums">
                  {item.year}
                </div>
              </div>

              {/* Card meta */}
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-widest text-text-secondary mb-2">
                  <span className="text-accent font-bold truncate">{item.category}</span>
                  <span className="shrink-0 tabular-nums">{item.id.replace("design-", "ARC #")}</span>
                </div>

                <h3 className="font-display font-bold text-xl uppercase tracking-tight text-text-primary group-hover:text-accent transition-colors mb-2">
                  {item.title}
                </h3>

                <p className="text-xs text-text-secondary line-clamp-2 leading-relaxed mb-4">
                  {item.description}
                </p>

                {/* tool chips */}
                <div className="flex items-center flex-wrap gap-1.5 mt-auto pt-4 border-t border-border/60">
                  {item.tools.slice(0, 3).map((tool) => (
                    <span
                      key={tool}
                      className="px-2 py-0.5 rounded bg-surface-card border border-border text-[9px] font-label uppercase tracking-wider text-text-secondary"
                    >
                      {tool}
                    </span>
                  ))}
                  {item.tools.length > 3 && (
                    <span className="text-[9px] font-mono text-text-secondary">
                      +{item.tools.length - 3}
                    </span>
                  )}
                  <span className="ml-auto text-[10px] font-label font-semibold uppercase text-text-secondary group-hover:text-accent flex items-center gap-1 transition-colors">
                    Inspect <Eye size={11} />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Archive note */}
        <p className="mt-8 text-[10px] font-label uppercase tracking-widest text-text-secondary">
          Archive reference {String(filteredItems.length).padStart(2, "0")} / {String(DESIGN_SHOWCASE.length).padStart(2, "0")} ·
          thumbnails render from <span className="text-accent">/public/images/design</span> when supplied, otherwise a generated geometric proof.
        </p>
      </div>

      {/* Inspect modal */}
      {selectedPreview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedPreview.title} details`}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md p-4 sm:p-6 flex items-start sm:items-center justify-center overflow-y-auto"
          onClick={() => setSelectedPreview(null)}
        >
          <div
            className="relative w-full max-w-3xl rounded glass-deep p-5 sm:p-8 my-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* header */}
            <div className="flex items-start justify-between gap-4 pb-4 mb-6 border-b border-border">
              <div>
                <span className="font-mono text-xs text-accent uppercase font-bold tracking-widest">
                  {selectedPreview.category} // {selectedPreview.year}
                </span>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-tight text-text-primary mt-1.5">
                  {selectedPreview.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedPreview(null)}
                className="w-9 h-9 shrink-0 rounded-full glass-chip flex items-center justify-center text-text-secondary hover:text-text-primary hover:border-[var(--glass-border-hover)] transition-colors"
                aria-label="Close preview"
              >
                <X size={18} />
              </button>
            </div>

            {/* large preview */}
            <div className="group relative aspect-[16/9] rounded overflow-hidden border border-border bg-background-elevated mb-6">
              <DesignPreview item={selectedPreview} scale="modal" />
            </div>

            <p className="text-sm text-text-secondary leading-relaxed mb-6">{selectedPreview.description}</p>

            {/* tools + deliverables */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="p-4 rounded bg-surface-card border border-border">
                <h4 className="flex items-center gap-2 text-[10px] font-label font-bold uppercase tracking-widest text-text-primary mb-3">
                  <Wrench size={13} className="text-accent" />
                  Tools Used
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedPreview.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-2.5 py-1 rounded glass-chip text-[10px] font-label uppercase tracking-wider text-text-primary"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded bg-surface-card border border-border">
                <h4 className="flex items-center gap-2 text-[10px] font-label font-bold uppercase tracking-widest text-text-primary mb-3">
                  <FileCheck2 size={13} className="text-accent" />
                  Deliverables
                </h4>
                <ul className="space-y-1.5">
                  {selectedPreview.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-[11px] text-text-secondary leading-snug">
                      <span className="mt-1.5 w-1 h-1 rounded-full bg-accent shrink-0" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* footer */}
            <div className="p-4 rounded bg-surface-card border border-border flex flex-col sm:flex-row sm:items-center gap-3 text-xs">
              <span className="flex items-center gap-2 text-text-secondary">
                <Calendar size={13} className="text-accent" />
                <span>
                  Status: <strong className="text-text-primary">{selectedPreview.status}</strong>
                </span>
                {selectedPreview.format && (
                  <>
                    <span className="text-border">/</span>
                    <span>
                      Format: <strong className="text-text-primary">{selectedPreview.format}</strong>
                    </span>
                  </>
                )}
              </span>
              <button
                onClick={() => setSelectedPreview(null)}
                className="sm:ml-auto px-4 py-2 rounded bg-accent text-black font-bold uppercase tracking-wider text-xs hover:bg-accent-hover transition-colors"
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
