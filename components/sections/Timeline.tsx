import React from "react";
import { CAREER_TIMELINE } from "@/data/career";
import { Calendar, Building2, Briefcase } from "lucide-react";

export function Timeline() {
  return (
    <section id="experience" className="py-16 sm:py-24 lg:py-28 border-t border-border bg-[#0B0D0E]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Heading */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 self-start">
            <span className="text-text-secondary font-label text-xs uppercase tracking-widest font-semibold block mb-4">
              08 / Experience
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl uppercase tracking-[-0.04em] leading-[1.02] text-text-primary mb-6">
              A path across<br />
              <span className="text-accent">design &amp; IT.</span>
            </h2>
            <p className="text-text-secondary text-base leading-relaxed max-w-md">
              A chronological trajectory connecting print production, digital retouching, and motion graphics to enterprise IT support and technical teaching.
            </p>
          </div>

          {/* Right Chronological Timeline */}
          <div className="lg:col-span-7">
            <ol className="relative border-l border-border pl-6 sm:pl-8 space-y-12">
              {CAREER_TIMELINE.map((item, idx) => (
                <li key={idx} className="relative group">
                  {/* Timeline Indicator Dot */}
                  <span className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-3.5 h-3.5 rounded-full border border-border bg-surface flex items-center justify-center transition-colors group-hover:border-accent group-hover:bg-accent">
                    <span className="w-1.5 h-1.5 rounded-full bg-text-secondary group-hover:bg-black transition-colors" />
                  </span>

                  {/* Period Badge */}
                  <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase font-bold tracking-widest text-accent mb-2">
                    <Calendar size={12} />
                    <span>{item.period}</span>
                  </div>

                  {/* Role Title */}
                  <h3 className="font-display font-bold text-2xl uppercase tracking-tight text-text-primary group-hover:text-accent transition-colors">
                    {item.title}
                  </h3>

                  {/* Company */}
                  <div className="flex items-center gap-2 text-sm font-label font-semibold text-text-primary mt-1 mb-3">
                    <Building2 size={14} className="text-text-secondary" />
                    <span>{item.company}</span>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
