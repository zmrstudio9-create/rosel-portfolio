"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Compass, Layers, ShieldCheck } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionHeading";
import { ROZEL_CONFIG } from "@/data/config";

const STATS = [
  { value: "04", label: "Core disciplines" },
  { value: "06", label: "Professional roles" },
  { value: "07+", label: "Years in practice" },
  { value: "100%", label: "Local-first AI builds" },
];

export function About() {
  return (
    <section
      id="about"
      className="relative overflow-x-clip border-t border-[var(--border-subtle)] py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="ambient-glow ambient-glow-cyan pointer-events-none blur-3xl h-[420px] w-[420px] left-1/3 top-0 opacity-15"
      />

      <div className="relative z-10 mx-auto max-w-shell px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left — chapter heading */}
          <div className="lg:col-span-5">
            <SectionEyebrow id="about" />
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(1.9rem,4vw,2.9rem)] font-bold leading-[1.12] tracking-tight text-text-primary"
            >
              One practice.{" "}
              <span className="tahoe-gradient-text">Four disciplines.</span>
            </motion.h2>

            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-text-secondary">
              A trajectory from print production and photo retouching, through
              motion and interface design, into local AI engineering, web
              platforms and enterprise IT.
            </p>

            {/* Glass stat tiles */}
            <div className="mt-8 grid grid-cols-2 gap-3">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="liquid-glass hover-lift rounded-2xl px-4 py-4"
                >
                  <strong className="block text-2xl font-extrabold tracking-tight text-text-primary">
                    {stat.value}
                  </strong>
                  <span className="mt-1 block font-label text-[10px] uppercase tracking-[0.14em] text-text-secondary">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — narrative */}
          <div className="flex flex-col gap-5 lg:col-span-7">
            <p className="text-[19px] font-medium leading-snug tracking-tight text-text-primary sm:text-[22px]">
              I am {ROZEL_CONFIG.shortName} — a creative technologist working at
              the point where a strong visual idea converges with a resilient
              digital system.
            </p>

            <p className="text-[15px] leading-relaxed text-text-secondary sm:text-base">
              My practice spans brand identity and print production, local AI
              desktop tooling, Next.js and Telegram web ecosystems, and MikroTik
              / Windows Server infrastructure. Working across all four lets me
              approach a problem from both sides at once: how the experience
              should look and feel, and how the underlying system reliably
              performs.
            </p>

            <div className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                {
                  icon: <Layers size={17} />,
                  title: "Visual Systems",
                  body: "Khmer-inflected identity work, editorial typography, prepress production and motion.",
                },
                {
                  icon: <Compass size={17} />,
                  title: "Product Engineering",
                  body: "Typed Next.js applications, Telegram Mini Apps and payment-verified back ends.",
                },
                {
                  icon: <CheckCircle2 size={17} />,
                  title: "Technical Depth",
                  body: "ONNX GPU inference, PyQt6 desktop studios and segmented, routed networks.",
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="liquid-glass liquid-glass-inset hover-lift rounded-[24px] p-5"
                >
                  <span className="mb-3 grid h-9 w-9 place-items-center rounded-full bg-[image:var(--accent-gradient)] text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.4)]">
                    {card.icon}
                  </span>
                  <strong className="block text-[15px] font-semibold tracking-tight text-text-primary">
                    {card.title}
                  </strong>
                  <span className="mt-1.5 block text-[13px] leading-relaxed text-text-secondary">
                    {card.body}
                  </span>
                </div>
              ))}
            </div>

            {/* Integrity note */}
            <div className="liquid-glass mt-2 flex items-start gap-3 rounded-[24px] p-5 text-[13px] leading-relaxed text-text-secondary">
              <ShieldCheck size={18} className="mt-0.5 shrink-0 text-accent" />
              <span>
                <strong className="font-semibold tracking-tight text-text-primary">
                  Integrity standard:
                </strong>{" "}
                this portfolio presents verified work and active builds only.
                Fictional certifications and unconfirmed client claims are
                strictly excluded.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
