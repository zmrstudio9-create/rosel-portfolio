"use client";

import React, { useState } from "react";
import { SectionEyebrow } from "@/components/ui/SectionHeading";
import {
  CLI_SESSIONS,
  NETWORK_TAGS,
  TOPOLOGY_NODES,
  TOOLKIT,
  VLAN_LIST,
} from "@/data/networking";
import {
  Globe,
  Laptop,
  Layers3,
  Router,
  Server,
  Signal,
  Terminal,
  Wifi,
  Wrench,
} from "lucide-react";

type Tab = "topology" | "cli" | "tools";

const VLAN_ICONS = {
  workstation: <Laptop size={16} />,
  server: <Server size={16} />,
  wifi: <Wifi size={16} />,
};

export function NetworkingSection() {
  const [activeTab, setActiveTab] = useState<Tab>("topology");
  const [activeNode, setActiveNode] = useState<string>("core");
  const [activeSession, setActiveSession] = useState<string>(CLI_SESSIONS[0].id);
  const [activeBlock, setActiveBlock] = useState<number>(0);

  const session = CLI_SESSIONS.find((s) => s.id === activeSession) ?? CLI_SESSIONS[0];
  const block = session.blocks[Math.min(activeBlock, session.blocks.length - 1)];
  const detailNode = TOPOLOGY_NODES.find((n) => n.id === activeNode) ?? TOPOLOGY_NODES[1];

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: "topology", label: "Topology Map", icon: <Layers3 size={13} /> },
    { id: "cli", label: "CLI Diagnostic", icon: <Terminal size={13} /> },
    { id: "tools", label: "Toolkit", icon: <Wrench size={13} /> },
  ];

  return (
    <section id="networking" className="py-16 sm:py-24 lg:py-28 border-t border-border bg-surface relative overflow-hidden">
      <div
        aria-hidden="true"
        className="ambient-glow ambient-glow-emerald blur-3xl opacity-15 w-[560px] h-[560px] top-[6%] right-[-10%]"
      />

      <div className="relative z-10 max-w-shell mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left narrative */}
          <div className="lg:col-span-5 flex flex-col">
            <SectionEyebrow id="networking" />

            <h2 className="font-display font-bold text-4xl sm:text-5xl uppercase tracking-[-0.04em] leading-[1.02] text-text-primary mb-6">
              Infrastructure,<br />
              <span className="text-accent">made legible.</span>
            </h2>

            <p className="text-text-primary font-label text-lg font-medium leading-snug mb-4">
              Enterprise routing and directory services: MikroTik RouterOS at the edge, Windows Server 2019 Active Directory on the inside.
            </p>

            <p className="text-text-secondary text-sm sm:text-base leading-relaxed mb-6">
              PPPoE subscriber authentication, VLAN segmentation with default-deny forwarding, bandwidth queues that keep latency-sensitive traffic usable, L2TP/IPsec for remote staff, and a domain controller that governs users, machines and policy from one place.
            </p>

            {/* capability tags */}
            <div className="flex flex-wrap gap-2 mb-8">
              {NETWORK_TAGS.map((tool) => (
                <span
                  key={tool}
                  className="px-3 py-1 rounded glass-chip text-[10px] font-label font-bold uppercase tracking-wider text-text-secondary"
                >
                  {tool}
                </span>
              ))}
            </div>

            {/* sub-tabs */}
            <div className="flex items-center gap-1.5 p-1.5 rounded glass-chip w-fit flex-wrap">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  aria-pressed={activeTab === tab.id}
                  className={`px-3 py-1.5 rounded text-xs font-label font-bold uppercase tracking-wide transition-colors flex items-center gap-1.5 ${
                    activeTab === tab.id
                      ? "bg-accent text-black"
                      : "text-text-secondary hover:text-text-primary"
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right visual */}
          <div className="lg:col-span-7 min-w-0">
            <div className="rounded glass-deep p-5 sm:p-8">
              <div className="flex items-center justify-between gap-3 pb-4 mb-6 border-b border-border text-[10px] font-mono uppercase tracking-widest text-text-secondary">
                <span className="flex items-center gap-2 text-text-primary font-bold min-w-0">
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse shrink-0" />
                  <span className="truncate">SYS.INFRA // NETWORK ARCHITECTURE</span>
                </span>
                <span className="text-accent font-bold shrink-0 hidden sm:inline">
                  LIVE DEPLOYMENT STUDY
                </span>
              </div>

              {/* ---------------- TOPOLOGY ---------------- */}
              {activeTab === "topology" && (
                <div className="space-y-6">
                  <div className="flex flex-col items-center">
                    {TOPOLOGY_NODES.map((node, i) => {
                      const isActive = activeNode === node.id;
                      const Icon =
                        node.tier === "wan" ? Globe : node.tier === "core" ? Router : Layers3;
                      return (
                        <React.Fragment key={node.id}>
                          <button
                            onClick={() => setActiveNode(node.id)}
                            aria-pressed={isActive}
                            className={`w-full max-w-md px-4 py-3 rounded border flex items-center gap-3 text-left transition-all duration-300 ${
                              isActive
                                ? "glass-accent"
                                : "glass-chip hover:border-[var(--glass-border-hover)]"
                            }`}
                          >
                            <span
                              className={`w-9 h-9 rounded flex items-center justify-center shrink-0 transition-colors ${
                                isActive ? "bg-accent text-black" : "bg-surface border border-border text-accent"
                              }`}
                            >
                              <Icon size={17} />
                            </span>
                            <span className="min-w-0">
                              <strong className="block text-[11px] sm:text-xs font-label uppercase text-text-primary truncate">
                                {node.label}
                              </strong>
                              <span className="block text-[10px] text-text-secondary truncate">
                                {node.sub}
                              </span>
                            </span>
                            <span
                              className={`ml-auto text-[9px] font-mono uppercase shrink-0 ${
                                isActive ? "text-accent font-bold" : "text-text-secondary"
                              }`}
                            >
                              {node.tier}
                            </span>
                          </button>

                          {i < TOPOLOGY_NODES.length - 1 && (
                            <div className="flex flex-col items-center py-1" aria-hidden="true">
                              <svg width="14" height="26" viewBox="0 0 14 26" className="overflow-visible">
                                <line
                                  x1="7"
                                  y1="0"
                                  x2="7"
                                  y2="20"
                                  stroke="var(--accent)"
                                  strokeWidth="1.5"
                                  className="animate-dash-flow"
                                  opacity="0.65"
                                />
                                <path d="M 3 18 L 7 24 L 11 18" fill="none" stroke="var(--accent)" strokeWidth="1.5" opacity="0.65" />
                              </svg>
                            </div>
                          )}
                        </React.Fragment>
                      );
                    })}

                    {/* trunk fan-out */}
                    <div className="w-full max-w-md h-6 relative mt-1" aria-hidden="true">
                      <svg viewBox="0 0 400 24" preserveAspectRatio="none" className="w-full h-full">
                        <path d="M 200 0 L 200 10" stroke="var(--accent)" strokeWidth="1.5" opacity="0.5" />
                        <path d="M 66 10 L 334 10" stroke="var(--accent)" strokeWidth="1.5" opacity="0.5" />
                        <path d="M 66 10 L 66 22" stroke="var(--accent)" strokeWidth="1.5" opacity="0.5" />
                        <path d="M 200 10 L 200 22" stroke="var(--accent)" strokeWidth="1.5" opacity="0.5" />
                        <path d="M 334 10 L 334 22" stroke="var(--accent)" strokeWidth="1.5" opacity="0.5" />
                      </svg>
                    </div>

                    {/* VLAN access layer */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full">
                      {VLAN_LIST.map((vlan) => (
                        <button
                          key={vlan.id}
                          onClick={() => setActiveNode(vlan.id)}
                          className={`p-3.5 rounded border text-left transition-all duration-300 flex flex-col items-start gap-1 ${
                            activeNode === vlan.id
                              ? "glass-accent"
                              : "glass-chip hover:border-[var(--glass-border-hover)]"
                          }`}
                        >
                          <span className="text-accent">{VLAN_ICONS[vlan.icon]}</span>
                          <span className="text-[9px] font-mono text-accent uppercase font-bold tracking-widest">
                            {vlan.vlan}
                          </span>
                          <strong className="text-[10.5px] font-label font-bold uppercase text-text-primary leading-tight">
                            {vlan.label}
                          </strong>
                          <small className="text-[9px] text-text-secondary font-mono tabular-nums">
                            {vlan.subnet}
                          </small>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* detail readout */}
                  <div className="p-4 rounded bg-surface-card border border-border text-xs leading-relaxed">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[10px] font-mono text-accent uppercase font-bold tracking-widest">
                        {TOPOLOGY_NODES.find((n) => n.id === activeNode)?.label ??
                          VLAN_LIST.find((v) => v.id === activeNode)?.label ??
                          "NODE"}
                        {" // CONFIGURATION NOTE"}
                      </span>
                      <Signal size={13} className="text-accent shrink-0" />
                    </div>
                    <p className="text-text-secondary">
                      {(
                        TOPOLOGY_NODES.find((n) => n.id === activeNode)?.detail ??
                        VLAN_LIST.find((v) => v.id === activeNode)?.detail ??
                        ""
                      )}
                    </p>
                  </div>
                </div>
              )}

              {/* ---------------- CLI DIAGNOSTIC ---------------- */}
              {activeTab === "cli" && (
                <div>
                  {/* session switch */}
                  <div className="flex items-center gap-2 mb-4 flex-wrap">
                    {CLI_SESSIONS.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => {
                          setActiveSession(s.id);
                          setActiveBlock(0);
                        }}
                        aria-pressed={activeSession === s.id}
                        className={`px-3 py-1.5 rounded text-[10px] font-label font-bold uppercase tracking-wider transition-colors ${
                          activeSession === s.id
                            ? "bg-accent text-black"
                            : "glass-chip text-text-secondary hover:text-text-primary"
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>

                  {/* command selector */}
                  <div className="flex items-center gap-1.5 mb-4 overflow-x-auto no-scrollbar pb-1">
                    {session.blocks.map((b, i) => (
                      <button
                        key={b.cmd}
                        onClick={() => setActiveBlock(i)}
                        className={`shrink-0 px-2.5 py-1 rounded font-mono text-[10px] transition-colors ${
                          i === activeBlock
                            ? "bg-surface-card border border-[var(--glass-border-hover)] text-accent"
                            : "border border-border text-text-secondary hover:text-text-primary"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")} · {b.cmd.split(" ")[0]}
                      </button>
                    ))}
                  </div>

                  {/* terminal */}
                  <div className="rounded border border-border bg-[#07070a] overflow-hidden">
                    <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border bg-[#0d0d11] text-[10px] font-mono uppercase tracking-widest text-text-secondary">
                      <span className="flex gap-1.5" aria-hidden="true">
                        <span className="w-2 h-2 rounded-full bg-red-500/60" />
                        <span className="w-2 h-2 rounded-full bg-yellow-500/60" />
                        <span className="w-2 h-2 rounded-full bg-[var(--accent)]/70" />
                      </span>
                      <Terminal size={12} className="text-accent ml-1" />
                      <span className="text-text-primary font-bold">{session.host}</span>
                      <span className="hidden sm:inline">/ {session.system}</span>
                    </div>

                    <div className="p-4 font-mono text-[11px] leading-relaxed overflow-x-auto max-h-[420px] overflow-y-auto">
                      <p className="whitespace-pre-wrap break-words">
                        <span className="text-accent font-bold">{session.prompt}</span>
                        <span className="text-text-primary">{block.cmd}</span>
                      </p>
                      {block.out.map((line, i) => (
                        <p
                          key={i}
                          className="whitespace-pre text-text-secondary pl-0 sm:pl-2"
                        >
                          {line || " "}
                        </p>
                      ))}
                      <p className="text-accent font-bold mt-2">
                        {session.prompt}
                        <span className="inline-block w-2 h-3.5 bg-accent/80 animate-pulse ml-0.5 align-middle" />
                      </p>
                    </div>

                    {block.note && (
                      <div className="px-4 py-2.5 border-t border-border text-[10px] font-label uppercase tracking-wider text-text-secondary bg-surface-card">
                        <span className="text-accent font-bold">NOTE /</span> {block.note}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* ---------------- TOOLKIT ---------------- */}
              {activeTab === "tools" && (
                <div className="space-y-5">
                  {(["Routing", "Directory", "Testing", "Physical"] as const).map((category) => {
                    const items = TOOLKIT.filter((t) => t.category === category);
                    if (items.length === 0) return null;
                    return (
                      <div key={category}>
                        <div className="flex items-center gap-2 mb-2.5">
                          <span className="text-[10px] font-mono text-accent uppercase font-bold tracking-widest">
                            {category}
                          </span>
                          <span aria-hidden="true" className="h-px flex-1 bg-border" />
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {items.map((t) => (
                            <div
                              key={t.name}
                              className="p-3.5 rounded glass-chip glass-panel-hover transition-all duration-300"
                            >
                              <strong className="text-[11px] font-label uppercase text-text-primary block mb-1">
                                {t.name}
                              </strong>
                              <span className="text-[11px] text-text-secondary leading-relaxed">
                                {t.desc}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* quick spec strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
              {[
                { k: "Edge Platform", v: "MikroTik RouterOS" },
                { k: "Directory", v: "Windows Server 2019" },
                { k: "Segmentation", v: "VLAN 10 / 20 / 30" },
                { k: "Remote Access", v: "L2TP / IPsec" },
              ].map((spec) => (
                <div key={spec.k} className="p-3 rounded glass-chip">
                  <small className="block text-[9px] font-label uppercase tracking-wider text-text-secondary mb-1">
                    {spec.k}
                  </small>
                  <strong className="text-[10.5px] font-label uppercase text-text-primary block leading-tight">
                    {spec.v}
                  </strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
