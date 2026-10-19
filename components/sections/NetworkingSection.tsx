"use client";

import React, { useState } from "react";
import { Network, Server, Globe, Router, Laptop, ShieldCheck, Terminal, Cpu } from "lucide-react";

export function NetworkingSection() {
  const [activeTab, setActiveTab] = useState<"topology" | "config" | "tools">("topology");

  return (
    <section id="networking" className="py-16 sm:py-24 lg:py-28 border-t border-border bg-[#0E1012]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-5 flex flex-col">
            <span className="text-text-secondary font-label text-xs uppercase tracking-widest font-semibold block mb-4">
              06 / Networking &amp; Infrastructure
            </span>

            <h2 className="font-display font-bold text-4xl sm:text-5xl uppercase tracking-[-0.04em] leading-[1.02] text-text-primary mb-6">
              Infrastructure,<br />
              <span className="text-accent">made legible.</span>
            </h2>

            <p className="text-text-primary font-label text-lg font-medium leading-snug mb-4">
              Hands-on technical infrastructure capability spanning enterprise local area networks, router topology, and systematic hardware diagnostics.
            </p>

            <p className="text-text-secondary text-sm sm:text-base leading-relaxed mb-6">
              Drawing from real experience in hospitality IT environments and computer technical instruction, I design legible network architectures, secure subnet partitioning, and dependable client workstation environments.
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {[
                "LAN / WAN Routing",
                "Subnetting & VLANs",
                "Switch Configuration",
                "DHCP / DNS Services",
                "Network Diagnostics",
                "Hardware Provisioning",
              ].map((tool) => (
                <span
                  key={tool}
                  className="px-3 py-1 rounded border border-border bg-surface text-[10px] font-label font-bold uppercase tracking-wider text-text-secondary"
                >
                  {tool}
                </span>
              ))}
            </div>

            {/* Sub-tabs switch */}
            <div className="flex items-center gap-2 p-1 rounded border border-border bg-surface w-fit">
              <button
                onClick={() => setActiveTab("topology")}
                className={`px-3 py-1.5 rounded text-xs font-label font-bold uppercase transition-colors ${
                  activeTab === "topology" ? "bg-accent text-black" : "text-text-secondary hover:text-text-primary"
                }`}
              >
                Topology Map
              </button>
              <button
                onClick={() => setActiveTab("config")}
                className={`px-3 py-1.5 rounded text-xs font-label font-bold uppercase transition-colors ${
                  activeTab === "config" ? "bg-accent text-black" : "text-text-secondary hover:text-text-primary"
                }`}
              >
                CLI Diagnostic
              </button>
              <button
                onClick={() => setActiveTab("tools")}
                className={`px-3 py-1.5 rounded text-xs font-label font-bold uppercase transition-colors ${
                  activeTab === "tools" ? "bg-accent text-black" : "text-text-secondary hover:text-text-primary"
                }`}
              >
                Toolkit
              </button>
            </div>
          </div>

          {/* Right Visual Interactive Terminal / Diagram */}
          <div className="lg:col-span-7">
            <div className="rounded border border-border bg-surface p-6 sm:p-8 shadow-editorial">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-border text-[10px] font-mono uppercase tracking-widest text-text-secondary">
                <span className="flex items-center gap-2 text-text-primary font-bold">
                  <span className="w-2 h-2 rounded-full bg-accent animate-ping" />
                  SYS.INFRA // NETWORK ARCHITECTURE
                </span>
                <span className="text-accent font-bold">ACTIVE DEPLOYMENT STUDY</span>
              </div>

              {activeTab === "topology" && (
                <div className="relative py-6 flex flex-col items-center">
                  {/* WAN Layer */}
                  <div className="px-6 py-2.5 rounded border border-accent bg-accent text-black font-label text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-[0_0_20px_rgba(217,255,0,0.25)]">
                    <Globe size={14} />
                    <span>WAN Gateway // ISP Uplink</span>
                  </div>

                  <div className="w-0.5 h-8 bg-border my-1" />

                  {/* Core Router */}
                  <div className="px-6 py-2.5 rounded border border-border bg-[#0B0D0E] text-text-primary font-label text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                    <Router size={14} className="text-accent" />
                    <span>Edge Router [192.168.1.1]</span>
                  </div>

                  <div className="w-0.5 h-8 bg-border my-1" />

                  {/* Managed Switch */}
                  <div className="px-6 py-2.5 rounded border border-border bg-[#0B0D0E] text-text-primary font-label text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                    <Network size={14} className="text-accent" />
                    <span>L2/L3 Managed Switch (24-Port)</span>
                  </div>

                  <div className="w-full max-w-sm h-0.5 bg-border mt-3" />

                  {/* Client Subnets */}
                  <div className="grid grid-cols-3 gap-3 w-full max-w-md mt-3 text-center">
                    <div className="p-3 rounded border border-border bg-surface-card flex flex-col items-center">
                      <Laptop size={16} className="text-accent mb-1" />
                      <span className="text-[10px] font-label font-bold text-text-primary uppercase block">VLAN 10</span>
                      <small className="text-[9px] text-text-secondary">Workstations</small>
                    </div>

                    <div className="p-3 rounded border border-border bg-surface-card flex flex-col items-center">
                      <Server size={16} className="text-accent mb-1" />
                      <span className="text-[10px] font-label font-bold text-text-primary uppercase block">VLAN 20</span>
                      <small className="text-[9px] text-text-secondary">Local Server</small>
                    </div>

                    <div className="p-3 rounded border border-border bg-surface-card flex flex-col items-center">
                      <ShieldCheck size={16} className="text-accent mb-1" />
                      <span className="text-[10px] font-label font-bold text-text-primary uppercase block">VLAN 30</span>
                      <small className="text-[9px] text-text-secondary">Guest APs</small>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "config" && (
                <div className="p-4 rounded bg-[#070809] border border-border font-mono text-xs text-text-secondary space-y-2">
                  <div className="flex items-center gap-1.5 text-accent text-[10px] pb-2 border-b border-border">
                    <Terminal size={12} />
                    <span>TERMINAL DIAGNOSTIC CONSOLE</span>
                  </div>
                  <p className="text-text-primary"># interface GigabitEthernet0/0/1</p>
                  <p className="text-accent">  description Trunk-to-Core-Switch</p>
                  <p>  switchport mode trunk</p>
                  <p>  switchport trunk allowed vlan 10,20,30</p>
                  <p className="text-text-primary"># ping -c 4 192.168.1.254</p>
                  <p className="text-accent">  64 bytes from 192.168.1.254: icmp_seq=1 ttl=64 time=0.482 ms</p>
                  <p className="text-accent">  --- 192.168.1.254 ping statistics --- 0% packet loss</p>
                </div>
              )}

              {activeTab === "tools" && (
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { name: "Wireshark", desc: "Packet capture & protocol analysis" },
                    { name: "Cisco CLI", desc: "IOS switch & router provisioning" },
                    { name: "Nmap & Ping", desc: "Host discovery & port auditing" },
                    { name: "Cable Diagnostics", desc: "RJ-45 termination, patch panels, TDR" },
                  ].map((t) => (
                    <div key={t.name} className="p-3 rounded border border-border bg-surface-card">
                      <strong className="text-xs font-label uppercase text-accent block">{t.name}</strong>
                      <span className="text-[11px] text-text-secondary">{t.desc}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
