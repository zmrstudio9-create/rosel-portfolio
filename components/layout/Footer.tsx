"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ROZEL_CONFIG, SECTION_LINKS } from "@/data/config";
import { ArrowUpRight, Github, Mail } from "lucide-react";

export function Footer() {
  const [time, setTime] = useState("");
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Intl.DateTimeFormat("en-US", {
          timeZone: ROZEL_CONFIG.timezone,
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setTime(`Siem Reap · ${now} ${ROZEL_CONFIG.utcLabel}`);
      } catch {
        setTime(`Siem Reap · ${ROZEL_CONFIG.utcLabel}`);
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  const socialLinks = [
    { label: "GitHub", href: ROZEL_CONFIG.githubUrl, icon: Github },
    { label: "Email", href: `mailto:${ROZEL_CONFIG.email}`, icon: Mail },
    { label: "Telegram", href: ROZEL_CONFIG.telegramUrl, icon: ArrowUpRight },
  ].filter((link) => Boolean(link.href));

  return (
    <footer className="relative border-t border-[var(--border-subtle)] py-12">
      <div className="mx-auto max-w-shell px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-3">
          {/* Brand */}
          <Link href="/#home" className="group flex w-fit items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[image:var(--accent-gradient)] text-[12px] font-extrabold tracking-tight text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.45)]">
              {ROZEL_CONFIG.monogram}
            </span>
            <span className="flex flex-col leading-tight">
              <strong className="text-[15px] font-bold tracking-tight text-text-primary">
                {ROZEL_CONFIG.name}
              </strong>
              <small className="font-label text-[10px] uppercase tracking-[0.14em] text-text-secondary">
                {ROZEL_CONFIG.roleShort}
              </small>
            </span>
          </Link>

          {/* Social */}
          <div className="flex flex-wrap items-center justify-start gap-2.5 md:justify-center">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="liquid-glass-pill flex items-center gap-2 px-4 py-2 text-[12.5px] font-medium tracking-tight text-text-secondary transition-colors hover:text-text-primary"
              >
                <Icon size={14} />
                <span>{label}</span>
              </a>
            ))}
          </div>

          {/* Local time & copyright */}
          <div className="flex flex-col gap-1.5 text-[12px] text-text-secondary md:items-end">
            <span className="font-label tabular-nums">
              {time || `Siem Reap · ${ROZEL_CONFIG.utcLabel}`}
            </span>
            <span>© {currentYear} {ROZEL_CONFIG.shortName}. All work verified.</span>
          </div>
        </div>

        {/* Section index rail — mirrors the dock numbering exactly */}
        <div className="mt-10 flex flex-wrap items-center gap-x-2 gap-y-2 border-t border-[var(--border)] pt-6">
          {SECTION_LINKS.map((section) => (
            <Link
              key={section.id}
              href={`/#${section.id}`}
              className="flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--glass-chip-bg)] px-3 py-1.5 text-[12px] text-text-secondary transition-colors hover:border-[var(--glass-border-hover)] hover:text-text-primary"
            >
              <span className="font-label text-[10px] font-bold tabular-nums text-accent">
                {section.num}
              </span>
              <span>{section.label}</span>
            </Link>
          ))}
          <span className="ml-auto font-label text-[11px] tabular-nums text-text-secondary">
            {ROZEL_CONFIG.coordinates}
          </span>
        </div>
      </div>
    </footer>
  );
}
