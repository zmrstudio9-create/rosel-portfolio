import React from "react";

/**
 * Atmospheric Tahoe backdrop.
 *
 * Three slow-moving radial meshes (glacial cyan, cobalt blue, alpine emerald)
 * sit behind the whole document at z-index -10, over the theme canvas colour.
 * Purely decorative: fixed, pointer-events-none, and motion-free when the
 * visitor prefers reduced motion.
 */
export function TahoeBackdrop() {
  return (
    <div className="tahoe-mesh" aria-hidden="true">
      {/* Glacial cyan — upper left, the twilight sky over the lake */}
      <div className="tahoe-blob tahoe-blob-cyan tahoe-drift-a w-[62vw] h-[62vw] max-w-[900px] max-h-[900px] -top-[18%] -left-[12%] opacity-70" />

      {/* Cobalt blue — right rail, drifting behind the content column */}
      <div className="tahoe-blob tahoe-blob-cobalt tahoe-drift-b w-[54vw] h-[54vw] max-w-[780px] max-h-[780px] top-[18%] -right-[14%] opacity-60" />

      {/* Alpine emerald — low glow, far bank of the lake */}
      <div className="tahoe-blob tahoe-blob-emerald tahoe-drift-c w-[52vw] h-[52vw] max-w-[760px] max-h-[760px] bottom-[-16%] left-[18%] opacity-40" />

      {/* Second cyan pool near the footer so the page never goes flat */}
      <div className="tahoe-blob tahoe-blob-cyan tahoe-drift-b w-[40vw] h-[40vw] max-w-[560px] max-h-[560px] bottom-[6%] right-[4%] opacity-30" />

      {/* Silver-white refractive wash + hairline technical grid */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_-10%,rgba(255,255,255,0.10),transparent_58%)] dark:bg-[radial-gradient(120%_80%_at_50%_-10%,rgba(255,255,255,0.07),transparent_58%)]" />
      <div className="absolute inset-0 bg-tech-grid opacity-60 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_20%,#000_10%,transparent_75%)]" />
    </div>
  );
}
