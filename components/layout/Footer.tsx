"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ROZEL_CONFIG } from "@/data/config";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  const [time, setTime] = useState("");
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const updateTime = () => {
      const now = new Intl.DateTimeFormat("en-US", {
        timeZone: ROZEL_CONFIG.timezone,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
      setTime(`Phnom Penh · ${now} GMT+7`);
    };

    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="py-12 border-t border-border bg-[#0B0D0E] text-text-secondary font-label text-xs">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        {/* Brand */}
        <Link href="#home" className="flex items-center gap-3 w-fit group">
          <div className="w-8 h-8 rounded bg-accent text-black font-label font-bold text-xs flex items-center justify-center">
            RZ
          </div>
          <div>
            <strong className="block text-text-primary font-display font-bold tracking-wide">
              {ROZEL_CONFIG.name}
            </strong>
            <small className="block text-[9px] uppercase tracking-wider text-text-secondary">
              Creative Technologist
            </small>
          </div>
        </Link>

        {/* Links */}
        <div className="flex items-center gap-6 md:justify-center">
          <a
            href={ROZEL_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-accent transition-colors uppercase font-bold"
          >
            <span>GitHub</span>
            <ArrowUpRight size={13} />
          </a>
          <a
            href={`mailto:${ROZEL_CONFIG.email}`}
            className="flex items-center gap-1 hover:text-accent transition-colors uppercase font-bold"
          >
            <span>Email</span>
            <ArrowUpRight size={13} />
          </a>
        </div>

        {/* Local time & copyright */}
        <div className="flex flex-col sm:flex-row md:justify-end gap-3 sm:gap-6 text-[10px] uppercase tracking-wider">
          <span>{time || "Phnom Penh · GMT+7"}</span>
          <span>© {currentYear} ROZEL</span>
        </div>
      </div>
    </footer>
  );
}
