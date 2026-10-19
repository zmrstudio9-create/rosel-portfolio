import React from "react";
import { Sparkles, CheckCircle2 } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-16 sm:py-24 lg:py-28 border-t border-border relative">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left Heading */}
          <div className="lg:col-span-5">
            <span className="text-text-secondary font-label text-xs uppercase tracking-widest font-semibold block mb-4">
              01 / About
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl uppercase tracking-[-0.04em] leading-[1.02] text-text-primary">
              One practice.<br />
              <span className="text-accent">Multiple disciplines.</span>
            </h2>
          </div>

          {/* Right Content */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <p className="text-text-primary font-label text-xl sm:text-2xl font-medium tracking-tight leading-snug">
              I am Rozel, a multidisciplinary creative and technical professional interested in the point where a strong visual idea converges with a resilient digital system.
            </p>

            <p className="text-text-secondary text-base sm:text-lg leading-relaxed">
              My practice spans brand identity systems, AI application development, frontend web engineering, and enterprise IT infrastructure. This cross-disciplinary range allows me to approach technical challenges from both sides: how the experience should look and feel, and how the underlying architecture reliably performs.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-2">
              <div className="p-4 rounded border border-border bg-surface flex items-start gap-3">
                <CheckCircle2 className="text-accent mt-0.5 shrink-0" size={18} />
                <div>
                  <strong className="block text-text-primary text-sm font-label font-bold uppercase mb-1">
                    Visual Systems
                  </strong>
                  <span className="text-xs text-text-secondary leading-relaxed">
                    Editorial typography, identity systems, design tokens, and digital brand experiences.
                  </span>
                </div>
              </div>

              <div className="p-4 rounded border border-border bg-surface flex items-start gap-3">
                <CheckCircle2 className="text-accent mt-0.5 shrink-0" size={18} />
                <div>
                  <strong className="block text-text-primary text-sm font-label font-bold uppercase mb-1">
                    Technical Depth
                  </strong>
                  <span className="text-xs text-text-secondary leading-relaxed">
                    Modern Next.js/React engineering, multi-provider AI voice workflows, and network diagnostics.
                  </span>
                </div>
              </div>
            </div>

            {/* Truth Note */}
            <div className="p-4 rounded border border-border bg-surface-card flex items-center gap-3 text-xs text-text-secondary">
              <Sparkles className="text-accent shrink-0" size={16} />
              <span>
                <strong className="text-text-primary">Integrity Standard:</strong> This portfolio presents verified work and active builds only. Fictional certifications and unconfirmed client claims are strictly excluded.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
