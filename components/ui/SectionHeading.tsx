import React from "react";
import { sectionNumber } from "@/data/config";

interface SectionEyebrowProps {
  /** Must match a SECTION_LINKS id so the number equals the navbar index */
  id: string;
  /** Override the trailing label; defaults to the navbar label */
  label?: string;
  className?: string;
}

/**
 * Renders the numbered section eyebrow ("01 / ABOUT") from the same map the
 * navbar consumes, so the two can never drift apart.
 */
export function SectionEyebrow({ id, label, className = "" }: SectionEyebrowProps) {
  const section = sectionNumber(id);
  const num = section?.num ?? "--";
  const text = (label ?? section?.label ?? id).toUpperCase();

  return (
    <span
      className={`flex items-center gap-2.5 font-label text-[11px] font-semibold uppercase tracking-[0.22em] text-text-secondary mb-5 ${className}`}
    >
      <span className="text-accent font-bold tabular-nums">{num}</span>
      <span aria-hidden="true" className="h-px w-6 bg-accent/60" />
      <span>{text}</span>
    </span>
  );
}

interface SectionHeadingProps {
  id: string;
  eyebrowLabel?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  /** "left" = heading only, "split" = heading + right-aligned lead paragraph */
  align?: "split" | "left";
  className?: string;
}

export function SectionHeading({
  id,
  eyebrowLabel,
  title,
  lead,
  align = "split",
  className = "",
}: SectionHeadingProps) {
  return (
    <div
      className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 ${className}`}
    >
      <div>
        <SectionEyebrow id={id} label={eyebrowLabel} />
        <h2 className="font-display font-bold text-4xl sm:text-5xl uppercase tracking-[-0.04em] leading-[1.02] text-text-primary">
          {title}
        </h2>
      </div>
      {lead && align === "split" && (
        <p className="max-w-md text-text-secondary text-base leading-relaxed md:text-right">
          {lead}
        </p>
      )}
    </div>
  );
}
