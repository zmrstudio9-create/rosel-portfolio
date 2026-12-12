import React from "react";
import { CAREER_TIMELINE } from "@/data/career";
import { SectionEyebrow } from "@/components/ui/SectionHeading";
import { Calendar, Building2 } from "lucide-react";

export function Timeline() {
  return (
    <section id="experience" className="py-16 sm:py-24 lg:py-28 border-t border-border overflow-x-clip bg-background relative">
      <div
        aria-hidden="true"
        className="ambient-glow ambient-glow-lime blur-3xl opacity-15 w-[380px] h-[380px] bottom-0 left-[-6%]"
      />
      <div className="relative z-10 max-w-shell mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Heading */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 self-start">
            <SectionEyebrow id="experience" />
            <h2 className="font-display font-bold text-4xl sm:text-5xl uppercase tracking-[-0.04em] leading-[1.02] text-text-primary mb-6">
              A path across<br />
              <span className="text-accent">design &amp; IT.</span>
            </h2>
            <p className="text-text-secondary text-base leading-relaxed max-w-md">
              A trajectory from print production and photo retouching through motion graphics, into enterprise IT support, technical teaching and network administration.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3">
              {[
                { k: "Roles Held", v: "06" },
                { k: "Disciplines", v: "Design → IT" },
              ].map((s) => (
                <div key={s.k} className="p-4 rounded glass-panel">
                  <small className="block text-[9px] font-label uppercase tracking-widest text-text-secondary mb-1">
                    {s.k}
                  </small>
                  <strong className="text-text-primary font-display text-lg uppercase">{s.v}</strong>
                </div>
              ))}
            </div>
          </div>

          {/* Right chronological timeline */}
          <div className="lg:col-span-7">
            <ol className="relative border-l border-border pl-6 sm:pl-8 space-y-12">
              {CAREER_TIMELINE.map((item, idx) => (
                <li key={idx} className="relative group">
                  {/* indicator */}
                  <span className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-3.5 h-3.5 rounded-full border border-border bg-surface flex items-center justify-center transition-colors group-hover:border-accent group-hover:bg-accent">
                    <span className="w-1.5 h-1.5 rounded-full bg-text-secondary group-hover:bg-black transition-colors" />
                  </span>

                  <div className="p-5 rounded glass-panel glass-panel-hover">
                    {/* period badge */}
                    <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded glass-chip text-text-primary mb-2">
                      <Calendar size={12} className="text-accent" />
                      <span>{item.period}</span>
                    </div>

                    <h3 className="font-display font-bold text-2xl uppercase tracking-tight text-text-primary group-hover:text-accent transition-colors">
                      {item.title}
                    </h3>

                    <div className="flex items-center gap-2 text-sm font-label font-semibold text-text-primary mt-1 mb-3">
                      <Building2 size={14} className="text-text-secondary" />
                      <span>{item.company}</span>
                    </div>

                    <p className="text-sm text-text-secondary leading-relaxed">{item.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
