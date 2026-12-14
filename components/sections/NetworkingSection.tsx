"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { SectionEyebrow } from "@/components/ui/SectionHeading";
import {
  CLI_SESSIONS,
  NETWORK_TAGS,
  TOPOLOGY_NODES,
  TOOLKIT,
  VLAN_LIST,
} from "@/data/networking";
import {
  Activity,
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

const VLAN_ICONS: Record<string, React.ReactNode> = {
  workstation: <Laptop size={16} />,
  server: <Server size={16} />,
  wifi: <Wifi size={16} />,
};

const TABS: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: "topology", label: "Topology Map", icon: <Layers3 size={13} /> },
  { id: "cli", label: "RouterOS CLI", icon: <Terminal size={13} /> },
  { id: "tools", label: "Toolkit", icon: <Wrench size={13} /> },
];

const SPECS = [
  { k: "Edge platform", v: "MikroTik RouterOS" },
  { k: "Directory", v: "Windows Server 2019" },
  { k: "Segmentation", v: "VLAN 10 / 20 / 30" },
  { k: "Remote access", v: "L2TP / IPsec" },
];

export function NetworkingSection() {
  const [activeTab, setActiveTab] = useState<Tab>("topology");
  const [activeNode, setActiveNode] = useState<string>("core");
  const [activeSession, setActiveSession] = useState<string>(CLI_SESSIONS[0].id);
  const [activeBlock, setActiveBlock] = useState<number>(0);

  const session = CLI_SESSIONS.find((s) => s.id === activeSession) ?? CLI_SESSIONS[0];
  const block = session.blocks[Math.min(activeBlock, session.blocks.length - 1)];
  const nodeLabel =
    TOPOLOGY_NODES.find((n) => n.id === activeNode)?.label ??
    VLAN_LIST.find((v) => v.id === activeNode)?.label ??
    "Node";
  const nodeDetail =
    TOPOLOGY_NODES.find((n) => n.id === activeNode)?.detail ??
    VLAN_LIST.find((v) => v.id === activeNode)?.detail ??
    "";

  return (
    <section
      id="networking"
      className="relative overflow-hidden border-t border-[var(--border-subtle)] py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="ambient-glow ambient-glow-emerald pointer-events-none blur-3xl h-[560px] w-[560px] right-[-10%] top-[6%] opacity-15"
      />

      <div className="relative z-10 mx-auto max-w-shell px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left narrative */}
          <div className="flex flex-col lg:col-span-5">
            <SectionEyebrow id="networking" />

            <h2 className="mb-6 text-[clamp(1.9rem,4vw,2.9rem)] font-bold leading-[1.12] tracking-tight text-text-primary">
              Infrastructure,{" "}
              <span className="tahoe-gradient-text">made legible.</span>
            </h2>

            <p className="mb-4 text-[16px] font-medium leading-snug tracking-tight text-text-primary">
              Enterprise routing and directory services: MikroTik RouterOS at the
              edge, Windows Server 2019 Active Directory on the inside.
            </p>

            <p className="mb-7 text-[14px] leading-relaxed text-text-secondary sm:text-[15px]">
              PPPoE subscriber authentication, VLAN segmentation with
              default-deny forwarding, bandwidth queues that keep
              latency-sensitive traffic usable, L2TP/IPsec for remote staff, and a
              domain controller that governs users, machines and policy from one
              place.
            </p>

            {/* Capability tags */}
            <div className="mb-8 flex flex-wrap gap-2">
              {NETWORK_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="liquid-glass-pill px-3 py-1.5 font-label text-[10px] uppercase tracking-[0.12em] text-text-secondary"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Glass tab switcher */}
            <div className="liquid-glass flex w-fit flex-wrap items-center gap-1 rounded-full p-1.5">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  aria-pressed={activeTab === tab.id}
                  className={`relative flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12.5px] font-medium tracking-tight transition-colors duration-300 ${
                    activeTab === tab.id
                      ? "text-text-primary"
                      : "text-text-secondary hover:text-text-primary"
                  }`}
                >
                  {activeTab === tab.id && (
                    <motion.span
                      layoutId="networkTabPill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[var(--glass-active-pill)] ring-1 ring-[var(--glass-active-ring)]"
                    />
                  )}
                  <span className={`relative ${activeTab === tab.id ? "text-accent" : ""}`}>
                    {tab.icon}
                  </span>
                  <span className="relative">{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Right visual */}
          <div className="min-w-0 lg:col-span-7">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="liquid-glass-deep liquid-rim rounded-[32px] p-5 sm:p-8"
            >
              <div className="mb-6 flex items-center justify-between gap-3 border-b border-[var(--border)] pb-4 font-label text-[10px] uppercase tracking-[0.16em] text-text-secondary">
                <span className="flex min-w-0 items-center gap-2 font-semibold text-text-primary">
                  <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-emerald-400" />
                  <span className="truncate">Sys.Infra // Network Architecture</span>
                </span>
                <span className="hidden shrink-0 font-semibold text-accent sm:inline">
                  Live deployment study
                </span>
              </div>

              {/* ---------------- TOPOLOGY MAP ---------------- */}
              {activeTab === "topology" && (
                <div className="space-y-6">
                  <div className="flex flex-col items-center">
                    {TOPOLOGY_NODES.map((node, i) => {
                      const isActive = activeNode === node.id;
                      const Icon = node.tier === "wan" ? Globe : node.tier === "core" ? Router : Layers3;
                      return (
                        <React.Fragment key={node.id}>
                          <button
                            type="button"
                            onClick={() => setActiveNode(node.id)}
                            aria-pressed={isActive}
                            className={`flex w-full max-w-md items-center gap-3 rounded-[24px] px-4 py-3.5 text-left transition-all duration-500 ${
                              isActive
                                ? "glass-accent"
                                : "liquid-glass-inset border border-[var(--border)] hover:border-[var(--glass-border-hover)]"
                            }`}
                          >
                            <span
                              className={`grid h-10 w-10 shrink-0 place-items-center rounded-2xl transition-all duration-500 ${
                                isActive
                                  ? "bg-[image:var(--accent-gradient)] text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.45)]"
                                  : "border border-[var(--border)] bg-[var(--glass-chip-bg)] text-accent"
                              }`}
                            >
                              <Icon size={18} strokeWidth={1.8} />
                            </span>
                            <span className="min-w-0 flex-1">
                              <strong className="block truncate text-[14px] font-semibold tracking-tight text-text-primary">
                                {node.label}
                              </strong>
                              <span className="block truncate text-[12px] text-text-secondary">
                                {node.sub}
                              </span>
                            </span>
                            <span
                              className={`shrink-0 rounded-full border border-white/10 px-2.5 py-1 font-label text-[9px] uppercase tracking-[0.12em] ${
                                isActive ? "text-accent" : "text-text-secondary"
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
                                  opacity="0.6"
                                />
                                <path
                                  d="M 3 18 L 7 24 L 11 18"
                                  fill="none"
                                  stroke="var(--accent)"
                                  strokeWidth="1.5"
                                  opacity="0.6"
                                />
                              </svg>
                            </div>
                          )}
                        </React.Fragment>
                      );
                    })}

                    {/* trunk fan-out */}
                    <div className="relative mt-1 h-6 w-full max-w-md" aria-hidden="true">
                      <svg viewBox="0 0 400 24" preserveAspectRatio="none" className="h-full w-full">
                        <path d="M 200 0 L 200 10" stroke="var(--accent)" strokeWidth="1.5" opacity="0.45" />
                        <path d="M 66 10 L 334 10" stroke="var(--accent)" strokeWidth="1.5" opacity="0.45" />
                        <path d="M 66 10 L 66 22" stroke="var(--accent)" strokeWidth="1.5" opacity="0.45" />
                        <path d="M 200 10 L 200 22" stroke="var(--accent)" strokeWidth="1.5" opacity="0.45" />
                        <path d="M 334 10 L 334 22" stroke="var(--accent)" strokeWidth="1.5" opacity="0.45" />
                      </svg>
                    </div>

                    {/* VLAN access layer */}
                    <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
                      {VLAN_LIST.map((vlan) => (
                        <button
                          key={vlan.id}
                          type="button"
                          onClick={() => setActiveNode(vlan.id)}
                          className={`flex flex-col items-start gap-1 rounded-[24px] p-4 text-left transition-all duration-500 ${
                            activeNode === vlan.id
                              ? "glass-accent"
                              : "liquid-glass-inset border border-white/[0.08] hover:border-[var(--glass-border-hover)]"
                          }`}
                        >
                          <span className="text-accent">{VLAN_ICONS[vlan.icon]}</span>
                          <span className="font-label text-[9.5px] font-bold uppercase tracking-[0.14em] text-accent">
                            {vlan.vlan}
                          </span>
                          <strong className="text-[12.5px] font-semibold leading-snug tracking-tight text-text-primary">
                            {vlan.label}
                          </strong>
                          <small className="font-label text-[10px] tabular-nums text-text-secondary">
                            {vlan.subnet}
                          </small>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* detail readout */}
                  <div className="liquid-glass-inset rounded-[24px] border border-white/10 p-5 text-[13px] leading-relaxed">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="font-label text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                        {nodeLabel} // Configuration note
                      </span>
                      <Signal size={14} className="shrink-0 text-accent" />
                    </div>
                    <p className="text-text-secondary">{nodeDetail}</p>
                  </div>
                </div>
              )}

              {/* ---------------- ROUTEROS CLI ---------------- */}
              {activeTab === "cli" && (
                <div>
                  <div className="mb-4 flex flex-wrap items-center gap-2">
                    {CLI_SESSIONS.map((entry) => (
                      <button
                        key={entry.id}
                        type="button"
                        onClick={() => {
                          setActiveSession(entry.id);
                          setActiveBlock(0);
                        }}
                        aria-pressed={activeSession === entry.id}
                        className={`liquid-glass-pill px-3.5 py-2 text-[12px] font-medium tracking-tight transition-colors ${
                          activeSession === entry.id
                            ? "!bg-[var(--glass-active-pill)] text-text-primary"
                            : "text-text-secondary hover:text-text-primary"
                        }`}
                      >
                        {entry.label}
                      </button>
                    ))}
                  </div>

                  <div className="no-scrollbar mb-4 flex items-center gap-1.5 overflow-x-auto pb-1">
                    {session.blocks.map((entry, i) => (
                      <button
                        key={entry.cmd}
                        type="button"
                        onClick={() => setActiveBlock(i)}
                        className={`shrink-0 rounded-full px-3 py-1.5 font-label text-[10.5px] tracking-tight transition-colors ${
                          i === activeBlock
                            ? "border border-[var(--glass-border-hover)] bg-[var(--glass-active-pill)] text-accent"
                            : "border border-[var(--border)] text-text-secondary hover:text-text-primary"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")} · {entry.cmd.split(" ")[0]}
                      </button>
                    ))}
                  </div>

                  {/* Mac-style glass terminal window */}
                  <div className="overflow-hidden rounded-[24px] border border-[var(--glass-border)] bg-[var(--console-bg)] shadow-[inset_0_1px_0_0_var(--glass-spec-soft)] backdrop-blur-2xl">
                    <div className="flex items-center gap-3 border-b border-[var(--border)] bg-[var(--console-chrome)] px-4 py-3">
                      <span className="flex gap-2" aria-hidden="true">
                        <span className="h-3 w-3 rounded-full bg-[#ff5f57] ring-1 ring-black/10" />
                        <span className="h-3 w-3 rounded-full bg-[#febc2e] ring-1 ring-black/10" />
                        <span className="h-3 w-3 rounded-full bg-[#28c840] ring-1 ring-black/10" />
                      </span>
                      <span className="mx-auto flex items-center gap-2 truncate font-label text-[11px] tracking-tight text-text-secondary">
                        <Terminal size={12} className="shrink-0 text-accent" />
                        <span className="truncate font-semibold text-text-primary">
                          {session.host}
                        </span>
                        <span className="hidden truncate sm:inline">— {session.system}</span>
                      </span>
                    </div>

                    <div className="max-h-[420px] overflow-auto p-4 font-label text-[11.5px] leading-relaxed">
                      <p className="break-words whitespace-pre-wrap">
                        <span className="font-bold text-accent">{session.prompt}</span>
                        <span className="text-text-primary">{block.cmd}</span>
                      </p>
                      {block.out.map((line, i) => (
                        <p key={i} className="whitespace-pre text-text-secondary">
                          {line || " "}
                        </p>
                      ))}
                      <p className="mt-2 font-bold text-accent">
                        {session.prompt}
                        <span className="ml-0.5 inline-block h-3.5 w-2 animate-pulse bg-accent/80 align-middle" />
                      </p>
                    </div>

                    {block.note && (
                      <div className="flex items-start gap-2 border-t border-white/[0.08] bg-white/[0.03] px-4 py-3 text-[12px] text-text-secondary">
                        <Activity size={13} className="mt-0.5 shrink-0 text-accent" />
                        <span>
                          <strong className="font-label text-[10px] uppercase tracking-[0.14em] text-accent">
                            Note /
                          </strong>{" "}
                          {block.note}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* ---------------- TOOLKIT ---------------- */}
              {activeTab === "tools" && (
                <div className="space-y-6">
                  {(["Routing", "Directory", "Testing", "Physical"] as const).map((category) => {
                    const items = TOOLKIT.filter((tool) => tool.category === category);
                    if (items.length === 0) return null;
                    return (
                      <div key={category}>
                        <div className="mb-3 flex items-center gap-2.5">
                          <span className="font-label text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                            {category}
                          </span>
                          <span aria-hidden="true" className="h-px flex-1 bg-[var(--border)]" />
                        </div>
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {items.map((tool) => (
                            <div
                              key={tool.name}
                              className="liquid-glass-inset hover-lift rounded-[24px] border border-[var(--border)] p-4"
                            >
                              <strong className="mb-1 block text-[13.5px] font-semibold tracking-tight text-text-primary">
                                {tool.name}
                              </strong>
                              <span className="text-[12.5px] leading-relaxed text-text-secondary">
                                {tool.desc}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </motion.div>

            {/* Quick spec strip */}
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {SPECS.map((spec) => (
                <div key={spec.k} className="liquid-glass rounded-[24px] p-4">
                  <small className="mb-1 block font-label text-[9px] uppercase tracking-[0.14em] text-text-secondary">
                    {spec.k}
                  </small>
                  <strong className="block text-[12.5px] font-semibold tracking-tight text-text-primary">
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
