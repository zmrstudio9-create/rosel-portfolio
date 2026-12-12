import React from "react";

interface AmbientGlowProps {
  tone?: "lime" | "emerald";
  className?: string;
  /** 0-100, multiplied onto the theme glow strength */
  intensity?: number;
  style?: React.CSSProperties;
}

/**
 * Decorative radial glow used behind the hero portrait and the featured
 * AI architecture card. Always pointer-events-none and never interactive.
 */
export function AmbientGlow({
  tone = "lime",
  className = "",
  intensity = 100,
  style,
}: AmbientGlowProps) {
  return (
    <div
      aria-hidden="true"
      className={`ambient-glow pointer-events-none blur-3xl ${
        tone === "lime" ? "ambient-glow-lime" : "ambient-glow-emerald"
      } ${className}`}
      style={{ opacity: (intensity / 100) * 0.15, ...style }}
    />
  );
}
