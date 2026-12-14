import React from "react";

interface AmbientGlowProps {
  tone?: "cyan" | "cobalt" | "emerald";
  className?: string;
  /** 0-100, multiplied onto the base glass glow strength */
  intensity?: number;
  style?: React.CSSProperties;
}

/**
 * Decorative radial Tahoe light pool. Always pointer-events-none and never
 * interactive; used behind the hero portrait and the case-study header.
 */
export function AmbientGlow({
  tone = "cyan",
  className = "",
  intensity = 100,
  style,
}: AmbientGlowProps) {
  const toneClass =
    tone === "cobalt" ? "ambient-glow-cobalt" : tone === "emerald" ? "ambient-glow-emerald" : "ambient-glow-cyan";

  return (
    <div
      aria-hidden="true"
      className={`ambient-glow pointer-events-none blur-3xl ${toneClass} ${className}`}
      style={{ opacity: (intensity / 100) * 0.16, ...style }}
    />
  );
}
