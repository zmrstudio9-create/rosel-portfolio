"use client";

import React, { useState } from "react";
import type { DesignItem } from "@/types";

interface DesignPreviewProps {
  item: DesignItem;
  className?: string;
  /** Larger type treatment for the inspect modal */
  scale?: "card" | "modal";
}

/** Deterministic pseudo-random so a card's composition never shifts on re-render. */
function seeded(id: string, i: number): number {
  let h = 2166136261;
  const str = `${id}:${i}`;
  for (let c = 0; c < str.length; c += 1) {
    h ^= str.charCodeAt(c);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 1000) / 1000;
}

/**
 * Rich visual preview container.
 *
 * Renders the real artwork from /public/images/design when the file exists and
 * falls back to a generated liquid-glass abstract proof (refractive pools +
 * geometric composition + monogram lockup) when it does not, or fails to load.
 */
export function DesignPreview({ item, className = "", scale = "card" }: DesignPreviewProps) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(item.image) && !failed;

  return (
    <div className={`relative h-full w-full ${className}`}>
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={item.image}
          alt={`${item.title} — ${item.category}`}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      ) : (
        <LiquidGlassFallback item={item} scale={scale} />
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Generated liquid-glass abstract proof                               */
/* ------------------------------------------------------------------ */

const VB_W = 320;
const VB_H = 200;

function LiquidGlassFallback({ item, scale }: { item: DesignItem; scale: "card" | "modal" }) {
  const monoSize = scale === "modal" ? 60 : 52;
  const line = "var(--preview-line)";
  const accent = "var(--accent)";

  const shapes: Record<DesignItem["variant"], React.ReactNode> = {
    grid: (
      <g stroke={line} strokeWidth="1">
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={`v${i}`} x1={40 + i * 60} y1="16" x2={40 + i * 60} y2={VB_H - 16} />
        ))}
        {[0, 1, 2].map((i) => (
          <line key={`h${i}`} x1="16" y1={40 + i * 60} x2={VB_W - 16} y2={40 + i * 60} />
        ))}
        <rect
          x={40 + Math.round(seeded(item.id, 1) * 3) * 60}
          y={40}
          width="60"
          height="60"
          rx="14"
          fill={accent}
          opacity="0.18"
          stroke="none"
        />
      </g>
    ),
    arc: (
      <g fill="none" stroke={line} strokeWidth="1.2">
        {[26, 46, 66, 86, 106].map((r, i) => (
          <circle
            key={r}
            cx={VB_W / 2}
            cy={VB_H / 2}
            r={r}
            opacity={1 - i * 0.13}
            strokeDasharray={i % 2 === 0 ? undefined : "3 5"}
          />
        ))}
        <path
          d={`M ${VB_W / 2 - 66} ${VB_H / 2} A 66 66 0 0 1 ${VB_W / 2} ${VB_H / 2 - 66}`}
          stroke={accent}
          strokeWidth="2"
          opacity="0.75"
        />
        <path
          d={`M ${VB_W / 2 + 46} ${VB_H / 2} A 46 46 0 0 1 ${VB_W / 2} ${VB_H / 2 + 46}`}
          stroke={accent}
          strokeWidth="2"
          opacity="0.45"
        />
      </g>
    ),
    wave: (
      <g fill="none" strokeWidth="1.4">
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const amp = 10 + seeded(item.id, i) * 16;
          const y = 46 + i * 22;
          return (
            <path
              key={i}
              d={`M -10 ${y} C 60 ${y - amp}, 110 ${y + amp}, 170 ${y} S 280 ${y - amp}, 340 ${y}`}
              stroke={i === 2 ? accent : line}
              opacity={i === 2 ? 0.85 : 1}
            />
          );
        })}
      </g>
    ),
    stack: (
      <g>
        {[0, 1, 2, 3, 4].map((i) => {
          const w = 60 + seeded(item.id, i) * 150;
          return (
            <rect
              key={i}
              x="28"
              y={30 + i * 28}
              width={w}
              height="14"
              rx="7"
              fill={i === 1 ? accent : "var(--text-primary)"}
              opacity={i === 1 ? 0.8 : 0.1}
            />
          );
        })}
        <line x1="28" y1="16" x2="28" y2={VB_H - 16} stroke={accent} strokeWidth="2" opacity="0.6" />
      </g>
    ),
    node: (
      <g>
        <g stroke={line} strokeWidth="1.2">
          <path d="M 60 60 L 160 40 L 260 90" fill="none" />
          <path d="M 60 60 L 110 140 L 260 90" fill="none" />
          <path d="M 110 140 L 230 160 L 260 90" fill="none" />
          <path d="M 160 40 L 230 160" fill="none" strokeDasharray="3 4" />
        </g>
        {[
          [60, 60],
          [160, 40],
          [260, 90],
          [110, 140],
          [230, 160],
        ].map(([cx, cy], i) => (
          <g key={i}>
            <circle
              cx={cx}
              cy={cy}
              r="9"
              fill={i === 2 ? accent : "var(--bg-elevated)"}
              stroke={accent}
              strokeWidth="1.4"
              opacity={i === 2 ? 0.9 : 1}
            />
            <circle cx={cx} cy={cy} r="2.5" fill={i === 2 ? "var(--accent-ink)" : accent} />
          </g>
        ))}
      </g>
    ),
    print: (
      <g fill="none" strokeWidth="1.2">
        <rect x="26" y="26" width="122" height="148" rx="10" stroke={line} />
        <rect x="172" y="26" width="122" height="70" rx="10" stroke={line} />
        <rect x="172" y="104" width="122" height="70" rx="10" stroke={accent} opacity="0.65" />
        {[
          [26, 26],
          [148, 26],
          [26, 174],
          [148, 174],
        ].map(([x, y], i) => (
          <g key={i} stroke={accent} opacity="0.7">
            <line x1={x - 10} y1={y} x2={x + 10} y2={y} />
            <line x1={x} y1={y - 10} x2={x} y2={y + 10} />
          </g>
        ))}
        <line x1="160" y1="16" x2="160" y2={VB_H - 16} stroke={line} strokeDasharray="4 4" />
      </g>
    ),
  };

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Tahoe glass base wash */}
      <div className="absolute inset-0 bg-white/[0.04] dark:bg-white/[0.04]" />
      <div className="absolute inset-0 bg-[radial-gradient(120%_100%_at_18%_0%,rgba(255,255,255,0.10),transparent_58%)]" />
      <div className="pointer-events-none absolute inset-0 bg-tech-grid-sm opacity-25" />

      {/* Refractive colour pools */}
      <div className="pointer-events-none absolute -left-10 -top-12 h-44 w-44 rounded-full bg-accent-cyan opacity-25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 -right-10 h-52 w-52 rounded-full bg-accent-cobalt opacity-25 blur-3xl" />

      {/* Specular hairline along the top edge */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent" />

      <svg
        viewBox={`0 0 ${VB_W} ${VB_H}`}
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        role="presentation"
        aria-hidden="true"
      >
        {shapes[item.variant] ?? shapes.grid}

        <text
          x="50%"
          y="50%"
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily="var(--font-display), sans-serif"
          fontWeight="800"
          fontSize={monoSize}
          letterSpacing="-2"
          fill="var(--text-primary)"
          opacity="0.9"
        >
          {item.monogram}
        </text>
      </svg>

      {/* Glass telemetry chips */}
      <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full border border-[var(--glass-border)] bg-[var(--glass-fill-pill)] px-2.5 py-1 font-label text-[9px] uppercase tracking-[0.14em] text-text-primary backdrop-blur-xl">
        <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--accent-glow)]" />
        <span>{item.category}</span>
      </div>
      <div className="absolute bottom-3 right-3 rounded-full border border-[var(--glass-border)] bg-[var(--glass-fill-pill)] px-2.5 py-1 font-label text-[9px] uppercase tracking-[0.14em] text-text-secondary backdrop-blur-xl">
        {item.format ?? "Source package"}
      </div>
    </div>
  );
}
