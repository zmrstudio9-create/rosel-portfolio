"use client";

import React from "react";
import { motion } from "framer-motion";
import { Building2, CalendarDays } from "lucide-react";
import { CAREER_TIMELINE } from "@/data/career";
import { SectionEyebrow } from "@/components/ui/SectionHeading";

export function Timeline() {
  return (
    <section
      id="experience"
      className="relative overflow-x-clip border-t border-[var(--border-subtle)] py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="ambient-glow ambient-glow-cyan pointer-events-none blur-3xl h-[380px] w-[380px] bottom-0 left-[-6%] opacity-15"
      />

      <div className="relative z-10 mx-auto max-w-shell px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left heading */}
          <div className="self-start lg:col-span-5 lg:sticky lg:top-32">
            <SectionEyebrow id="experience" />
            <h2 className="mb-6 text-[clamp(1.9rem,4vw,2.9rem)] font-bold leading-[1.12] tracking-tight text-text-primary">
              A path across{" "}
              <span className="tahoe-gradient-text">design &amp; IT.</span>
            </h2>
            <p className="max-w-md text-[15px] leading-relaxed text-text-secondary">
              From print production and photo retouching through motion
              graphics, into enterprise IT support, technical teaching and
              network administration.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3">
              {[
                { k: "Roles held", v: "06" },
                { k: "Disciplines", v: "Design → IT" },
              ].map((stat) => (
                <div key={stat.k} className="liquid-glass rounded-[24px] px-5 py-4">
                  <small className="mb-1 block font-label text-[9px] uppercase tracking-[0.14em] text-text-secondary">
                    {stat.k}
                  </small>
                  <strong className="block text-[18px] font-bold tracking-tight text-text-primary">
                    {stat.v}
                  </strong>
                </div>
              ))}
            </div>
          </div>

          {/* Right chronological rail */}
          <div className="lg:col-span-7">
            <ol className="relative space-y-5 border-l border-[var(--border-strong)] pl-6 sm:pl-9">
              {CAREER_TIMELINE.map((item, idx) => (
                <motion.li
                  key={`${item.period}-${item.company}`}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-70px" }}
                  transition={{ duration: 0.55, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                  className="group relative"
                >
                  {/* glass node on the rail */}
                  <span className="absolute -left-[31px] top-6 grid h-4 w-4 place-items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] transition-colors duration-300 group-hover:border-accent sm:-left-[43px]">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent opacity-60 transition-opacity duration-300 group-hover:opacity-100" />
                  </span>

                  <div className="liquid-glass hover-lift rounded-[28px] p-5 sm:p-6">
                    <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--glass-chip-bg)] px-3 py-1 font-label text-[10px] font-medium tracking-tight text-text-primary">
                      <CalendarDays size={12} className="text-accent" />
                      <span>{item.period}</span>
                    </div>

                    <h3 className="text-[21px] font-bold tracking-tight text-text-primary transition-colors duration-300 group-hover:text-accent sm:text-[23px]">
                      {item.title}
                    </h3>

                    <div className="mt-1 mb-3 flex items-center gap-2 text-[13.5px] font-medium text-text-primary">
                      <Building2 size={14} className="text-text-secondary" />
                      <span>{item.company}</span>
                    </div>

                    <p className="text-[13.5px] leading-relaxed text-text-secondary">
                      {item.description}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
