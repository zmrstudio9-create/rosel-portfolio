"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DESIGN_SHOWCASE, DESIGN_CATEGORIES } from "@/data/designWork";
import type { DesignItem } from "@/types";
import { DesignPreview } from "@/components/ui/DesignPreview";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Calendar, Eye, FileCheck2, Wrench, X } from "lucide-react";

export function DesignPortfolio() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedPreview, setSelectedPreview] = useState<DesignItem | null>(null);

  const filteredItems = DESIGN_SHOWCASE.filter(
    (item) => activeCategory === "All" || item.category === activeCategory,
  );

  const countFor = (cat: string) =>
    cat === "All"
      ? DESIGN_SHOWCASE.length
      : DESIGN_SHOWCASE.filter((d) => d.category === cat).length;

  // Escape to close + body scroll lock for the inspect modal
  useEffect(() => {
    if (!selectedPreview) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedPreview(null);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selectedPreview]);

  return (
    <section
      id="design"
      className="relative overflow-x-clip border-t border-[var(--border-subtle)] py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="ambient-glow ambient-glow-cyan pointer-events-none blur-3xl h-[500px] w-[500px] left-[-10%] top-[18%] opacity-15"
      />

      <div className="relative z-10 mx-auto max-w-shell px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="design"
          eyebrowLabel="Design"
          title={
            <>
              Visual craft,{" "}
              <span className="tahoe-gradient-text">brand systems.</span>
            </>
          }
          lead="Identity systems, Khmer-inspired monograms, press-ready poster and brochure production, motion graphics and interface design."
        />

        {/* Floating glass category pills */}
        <div
          className="no-scrollbar -mx-1 mb-10 flex items-center gap-2.5 overflow-x-auto px-1 pb-1"
          role="tablist"
          aria-label="Filter design archive by category"
        >
          {DESIGN_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            const count = countFor(cat);
            const disabled = count === 0 && cat !== "All";

            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                disabled={disabled}
                onClick={() => setActiveCategory(cat)}
                className={`liquid-glass-pill relative flex shrink-0 items-center gap-2 px-4 py-2 text-[13px] font-medium tracking-tight transition-all duration-300 ${
                  isActive
                    ? "!bg-[var(--glass-active-pill)] text-text-primary"
                    : disabled
                      ? "cursor-not-allowed text-text-secondary opacity-40"
                      : "text-text-secondary hover:text-text-primary"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeDesignCategoryPill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-[image:var(--accent-gradient)] opacity-20 ring-1 ring-[var(--glass-active-ring)]"
                  />
                )}
                <span className="relative">{cat}</span>
                <span
                  className={`relative font-label text-[10px] tabular-nums ${
                    isActive ? "text-accent" : "opacity-60"
                  }`}
                >
                  {String(count).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>

        {/* Archive grid */}
        <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <motion.button
              layout
              key={item.id}
              type="button"
              onClick={() => setSelectedPreview(item)}
              aria-label={`Inspect ${item.title}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="liquid-glass hover-lift group flex flex-col overflow-hidden rounded-[28px] text-left"
            >
              {/* Visual preview window */}
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border-b border-[var(--border)]">
                <DesignPreview item={item} />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="pointer-events-none absolute bottom-3 left-3 translate-y-1.5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="tahoe-btn inline-flex items-center gap-1.5 px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.12em]">
                    <Eye size={12} />
                    Inspect
                  </span>
                </div>
                <div className="pointer-events-none absolute right-3 top-3 rounded-full border border-[var(--glass-border)] bg-[var(--glass-fill-pill)] px-2 py-0.5 font-label text-[9.5px] tabular-nums tracking-[0.14em] text-text-secondary backdrop-blur-md">
                  {item.year}
                </div>
              </div>

              {/* Card meta */}
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-2 flex items-center justify-between gap-2 font-label text-[10px] uppercase tracking-[0.14em]">
                  <span className="truncate font-semibold text-accent">{item.category}</span>
                  <span className="shrink-0 tabular-nums text-text-secondary">
                    {item.id.replace("design-", "ARC #")}
                  </span>
                </div>

                <h3 className="mb-2 text-[19px] font-bold tracking-tight text-text-primary transition-colors group-hover:text-accent">
                  {item.title}
                </h3>

                <p className="mb-4 line-clamp-2 text-[13px] leading-relaxed text-text-secondary">
                  {item.description}
                </p>

                <div className="mt-auto flex flex-wrap items-center gap-1.5 border-t border-[var(--border)] pt-4">
                  {item.tools.slice(0, 3).map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-[var(--border)] bg-[var(--glass-chip-bg)] px-2.5 py-1 font-label text-[9.5px] uppercase tracking-[0.1em] text-text-secondary"
                    >
                      {tool}
                    </span>
                  ))}
                  {item.tools.length > 3 && (
                    <span className="font-label text-[10px] text-text-secondary">
                      +{item.tools.length - 3}
                    </span>
                  )}
                  <span className="ml-auto flex items-center gap-1 text-[11px] font-semibold text-text-secondary transition-colors group-hover:text-accent">
                    Inspect <Eye size={12} />
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </motion.div>

        <p className="mt-8 text-[11.5px] text-text-secondary">
          Archive {String(filteredItems.length).padStart(2, "0")} /{" "}
          {String(DESIGN_SHOWCASE.length).padStart(2, "0")} · artwork renders from{" "}
          <span className="font-label text-accent">/public/images/design</span> when a file is
          supplied, otherwise a generated liquid-glass proof.
        </p>
      </div>

      {/* Liquid Glass inspect modal */}
      <AnimatePresence>
        {selectedPreview && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedPreview.title} details`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="glass-scrim fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-4 sm:items-center sm:p-6"
            onClick={() => setSelectedPreview(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 26, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 26, scale: 0.97 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="liquid-glass-deep liquid-rim relative my-8 w-full max-w-3xl rounded-[28px] p-5 sm:p-8"
            >
              <div className="mb-6 flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
                <div className="min-w-0">
                  <span className="font-label text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                    {selectedPreview.category} · {selectedPreview.year}
                  </span>
                  <h3 className="mt-1.5 text-[24px] font-bold tracking-tight text-text-primary sm:text-[30px]">
                    {selectedPreview.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedPreview(null)}
                  className="liquid-glass-pill grid h-9 w-9 shrink-0 place-items-center text-text-secondary transition-colors hover:text-text-primary"
                  aria-label="Close preview"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Large preview window */}
              <div className="group relative mb-6 aspect-[16/9] overflow-hidden rounded-[24px] border border-white/[0.10]">
                <DesignPreview item={selectedPreview} scale="modal" />
              </div>

              <p className="mb-6 text-[14px] leading-relaxed text-text-secondary">
                {selectedPreview.description}
              </p>

              <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="liquid-glass-inset rounded-[24px] border border-white/10 p-5">
                  <h4 className="mb-3 flex items-center gap-2 text-[13px] font-semibold tracking-tight text-text-primary">
                    <Wrench size={14} className="text-accent" />
                    Tools used
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedPreview.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-1 font-label text-[10px] uppercase tracking-[0.1em] text-text-primary"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="liquid-glass-inset rounded-[24px] border border-white/10 p-5">
                  <h4 className="mb-3 flex items-center gap-2 text-[13px] font-semibold tracking-tight text-text-primary">
                    <FileCheck2 size={14} className="text-accent" />
                    Deliverables
                  </h4>
                  <ul className="space-y-1.5">
                    {selectedPreview.deliverables.map((entry) => (
                      <li key={entry} className="flex items-start gap-2 text-[12.5px] leading-snug text-text-secondary">
                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{entry}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-col gap-3 rounded-[24px] border border-white/10 bg-white/[0.04] p-4 text-[13px] sm:flex-row sm:items-center">
                <span className="flex flex-wrap items-center gap-2 text-text-secondary">
                  <Calendar size={14} className="text-accent" />
                  <span>
                    Status: <strong className="font-semibold text-text-primary">{selectedPreview.status}</strong>
                  </span>
                  {selectedPreview.format && (
                    <>
                      <span aria-hidden="true" className="text-text-secondary/50">/</span>
                      <span>
                        Format: <strong className="font-semibold text-text-primary">{selectedPreview.format}</strong>
                      </span>
                    </>
                  )}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedPreview(null)}
                  className="tahoe-btn sm:ml-auto inline-flex h-10 items-center px-4 text-[12.5px] font-semibold tracking-tight"
                >
                  Close preview
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
