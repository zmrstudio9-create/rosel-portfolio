import React from "react";
import { ArrowDown, Cpu, Sparkles, Volume2, Layers, GitFork } from "lucide-react";

export function AiShowcase() {
  return (
    <section id="ai-showcase" className="py-16 sm:py-24 lg:py-28 border-t border-border bg-[#0E1012] relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-3/4 -translate-y-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-5 flex flex-col">
            <span className="text-text-secondary font-label text-xs uppercase tracking-widest font-semibold block mb-4">
              04 / AI Engineering
            </span>

            <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full border border-accent/40 bg-accent/10 w-fit text-[10px] font-label font-bold uppercase tracking-widest text-accent">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
              <span>IN ACTIVE DEVELOPMENT</span>
            </div>

            <h2 className="font-display font-bold text-4xl sm:text-5xl uppercase tracking-[-0.04em] leading-[1.02] text-text-primary mb-6">
              Rzel<span className="text-accent">dubber</span>
            </h2>

            <p className="text-text-primary font-label text-lg font-medium leading-snug mb-4">
              An intelligent dubbing and text-to-speech orchestration platform architected around four voice provider models.
            </p>

            <p className="text-text-secondary text-sm sm:text-base leading-relaxed mb-6">
              Rzeldubber explores a unified pipeline from script ingestion to automated provider routing. By abstracting latency constraints, voice tone calibration, and audio synthesis APIs into a single engine, it delivers high-fidelity localized audio across multiple languages.
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {["Text to Speech", "Provider Routing", "AI Speech Synthesis", "Normalized Audio Stream", "API Orchestration"].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full border border-border bg-surface text-[10px] font-label font-bold uppercase tracking-wider text-text-secondary"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-4 text-xs font-label text-text-secondary">
              <span className="opacity-50">GitHub · Repository link pending</span>
              <span className="text-border">/</span>
              <span className="opacity-50">Live Demo · Pending deployment</span>
            </div>
          </div>

          {/* Right Visual Architecture Flow Diagram */}
          <div className="lg:col-span-7">
            <div className="rounded border border-border bg-surface p-6 sm:p-8 shadow-editorial">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-border text-[10px] font-mono uppercase tracking-widest text-text-secondary">
                <span className="text-text-primary font-bold">SYSTEM ARCHITECTURE // OVERVIEW</span>
                <span className="text-accent font-bold">FLOW v1.2</span>
              </div>

              {/* Node 1: Input */}
              <div className="p-4 rounded border border-border bg-[#0B0D0E] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded bg-surface border border-border flex items-center justify-center text-accent">
                    <Layers size={18} />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono text-accent uppercase block font-bold">STEP 01</span>
                    <strong className="text-text-primary text-sm font-label uppercase block">Structured Text Ingestion</strong>
                    <span className="text-xs text-text-secondary">Source script, phonetic marks &amp; timing cue parsing</span>
                  </div>
                </div>
                <span className="hidden sm:inline font-mono text-[9px] text-text-secondary uppercase">TOKENIZER</span>
              </div>

              {/* Flow Arrow */}
              <div className="flex justify-center my-3 text-accent">
                <ArrowDown size={18} className="animate-bounce" />
              </div>

              {/* Node 2: Router */}
              <div className="p-5 rounded border border-accent bg-accent/5 shadow-[0_0_30px_rgba(217,255,0,0.1)]">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded bg-accent text-black flex items-center justify-center font-bold">
                      <Cpu size={18} />
                    </div>
                    <div>
                      <span className="text-[9px] font-mono text-accent uppercase block font-bold">STEP 02</span>
                      <strong className="text-text-primary text-base font-label uppercase block">Dynamic Provider Router</strong>
                      <span className="text-xs text-text-secondary">Intelligent load distribution across 4 speech provider models</span>
                    </div>
                  </div>
                </div>

                {/* 4 Provider models grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-3 pt-3 border-t border-accent/20">
                  {["Model 01 · Neural", "Model 02 · Cloned", "Model 03 · Fast TTS", "Model 04 · Studio"].map((m, idx) => (
                    <div
                      key={m}
                      className="p-2.5 rounded bg-surface border border-border text-center hover:border-accent transition-colors"
                    >
                      <span className="text-[9px] font-mono text-accent block font-bold mb-0.5">0{idx + 1}</span>
                      <span className="text-[10px] font-label font-bold text-text-primary uppercase block">{m}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Flow Arrow */}
              <div className="flex justify-center my-3 text-accent">
                <ArrowDown size={18} className="animate-bounce" />
              </div>

              {/* Node 3: Audio Output */}
              <div className="p-4 rounded border border-border bg-[#0B0D0E] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded bg-surface border border-border flex items-center justify-center text-accent">
                    <Volume2 size={18} />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono text-accent uppercase block font-bold">STEP 03</span>
                    <strong className="text-text-primary text-sm font-label uppercase block">Normalized Audio Stream</strong>
                    <span className="text-xs text-text-secondary">High-fidelity WAV/MP3 broadcast-ready synthesized speech</span>
                  </div>
                </div>
                <span className="hidden sm:inline font-mono text-[9px] text-accent uppercase font-bold">24-BIT 48KHZ</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
