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
 * Renders a real thumbnail from /public/images/design when the file exists,
 * and falls back to a generated geometric + typographic SVG composition when
 * it does not (or fails to load).
 */
export function DesignPreview({ item, className = "", scale = "card" }: DesignPreviewProps) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(item.image) && !failed;

  return (
    <div className={`relative w-full h-full ${className}`}>
      {/* Generated / photographic surface */}
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={item.image}
          alt={`${item.title} — ${item.category}`}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      ) : (
        <GeometricFallback item={item} scale={scale} />
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* SVG geometric / typographic fallback composition                    */
/* ------------------------------------------------------------------ */

const VB_W = 320;
const VB_H = 200;

function GeometricFallback({ item, scale }: { item: DesignItem; scale: "card" | "modal" }) {
  const monoSize = scale === "modal" ? 62 : 54;
  const gridStroke = "var(--preview-line)";
  const accent = "var(--accent)";

  const shapes: Record<DesignItem["variant"], React.ReactNode> = {
    grid: (
      <g stroke={gridStroke} strokeWidth="1">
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
          fill={accent}
          opacity="0.16"
          stroke="none"
        />
      </g>
    ),
    arc: (
      <g fill="none" stroke={gridStroke} strokeWidth="1.2">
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
          opacity="0.7"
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
              stroke={i === 2 ? accent : gridStroke}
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
              fill={i === 1 ? accent : "var(--text-primary)"}
              opacity={i === 1 ? 0.8 : 0.09}
            />
          );
        })}
        <line x1="28" y1="16" x2="28" y2={VB_H - 16} stroke={accent} strokeWidth="2" opacity="0.6" />
      </g>
    ),
    node: (
      <g>
        <g stroke={gridStroke} strokeWidth="1.2">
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
            <circle cx={cx} cy={cy} r="9" fill={i === 2 ? accent : "var(--bg-elevated)"} stroke={accent} strokeWidth="1.4" opacity={i === 2 ? 0.9 : 1} />
            <circle cx={cx} cy={cy} r="2.5" fill={i === 2 ? "var(--accent-on)" : accent} />
          </g>
        ))}
      </g>
    ),
    print: (
      <g fill="none" strokeWidth="1.2">
        {/* imposition frames */}
        <rect x="26" y="26" width="122" height="148" stroke={gridStroke} />
        <rect x="172" y="26" width="122" height="70" stroke={gridStroke} />
        <rect x="172" y="104" width="122" height="70" stroke={accent} opacity="0.65" />
        {/* crop marks */}
        {[
          [26, 26],
          [148, 26],
          [26, 174],
          [148, 174],
        ].map(([x, y], i) => (
          <g key={i} stroke={accent} opacity="0.75">
            <line x1={x - 10} y1={y} x2={x + 10} y2={y} />
            <line x1={x} y1={y - 10} x2={x} y2={y + 10} />
          </g>
        ))}
        <line x1="160" y1="16" x2="160" y2={VB_H - 16} stroke={gridStroke} strokeDasharray="4 4" />
      </g>
    ),
  };

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* base wash */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_100%_at_20%_0%,rgba(255,255,255,0.05),transparent_60%)]" />
      <div className="absolute inset-0 bg-tech-grid-sm opacity-[0.13] pointer-events-none" />
      {/* ambient accent corner */}
      <div className="absolute -bottom-16 -right-12 w-56 h-56 rounded-full blur-3xl pointer-events-none opacity-[0.14] bg-accent" />

      <svg
        viewBox={`0 0 ${VB_W} ${VB_H}`}
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full transition-transform duration-500 ease-out group-hover:scale-105"
        role="presentation"
        aria-hidden="true"
      >
        {shapes[item.variant] ?? shapes.grid}

        {/* typography lockup */}
        <text
          x="50%"
          y="50%"
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily="var(--font-display), sans-serif"
          fontWeight="800"
          fontSize={monoSize}
          letterSpacing="-3"
          fill="var(--text-primary)"
          opacity="0.92"
        >
          {item.monogram}
        </text>
      </svg>

      {/* meta rails */}
      <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2 py-1 rounded glass-chip font-label text-[8px] font-bold uppercase tracking-[0.2em] text-text-secondary">
        <span className="w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_6px_var(--accent)]" />
        <span>{item.category}</span>
      </div>
      <div className="absolute bottom-3 right-3 px-2 py-1 rounded glass-chip font-mono text-[8px] uppercase tracking-[0.2em] text-text-secondary">
        {item.format ?? "SOURCE PACKAGE"}
      </div>
    </div>
  );
}
