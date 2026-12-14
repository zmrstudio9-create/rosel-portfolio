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
 * Numbered section eyebrow rendered as a floating glass tag.
 * The number is read from the same map the navbar consumes, so a section can
 * never show an index the dock disagrees with.
 */
export function SectionEyebrow({ id, label, className = "" }: SectionEyebrowProps) {
  const section = sectionNumber(id);
  const num = section?.num;
  const text = label ?? section?.label ?? id;

  return (
    <span
      className={`mb-5 inline-flex items-center gap-2.5 rounded-full border border-[var(--glass-border)] bg-[var(--glass-fill-pill)] px-3 py-1.5 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_0_0_var(--glass-spec)] ${className}`}
    >
      {num && (
        <>
          <span className="font-label text-[10px] font-bold tabular-nums tracking-[0.12em] text-accent">
            {num}
          </span>
          <span aria-hidden="true" className="h-3 w-px bg-[var(--border-strong)]" />
        </>
      )}
      <span className="font-label text-[10px] font-medium uppercase tracking-[0.16em] text-text-secondary">
        {text}
      </span>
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

/**
 * Section header used by every chapter: glass eyebrow tag, balanced Title Case
 * heading (tracking-tight, never shouted in caps) and an optional lead.
 */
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
      className={`mb-12 flex flex-col gap-6 md:items-end ${
        align === "split" ? "md:flex-row md:justify-between" : ""
      } ${className}`}
    >
      <div>
        <SectionEyebrow id={id} label={eyebrowLabel} />
        <h2 className="max-w-[18ch] text-[clamp(1.9rem,4vw,2.9rem)] font-bold leading-[1.1] tracking-tight text-text-primary">
          {title}
        </h2>
      </div>
      {lead && align === "split" && (
        <p className="max-w-md text-[15px] leading-relaxed text-text-secondary md:text-right">
          {lead}
        </p>
      )}
    </div>
  );
}
