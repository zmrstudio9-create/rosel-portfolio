"use client";

import React, { useState, useEffect } from "react";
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
    <footer className="py-12 border-t border-border bg-background text-text-secondary font-label text-xs">
      <div className="max-w-shell mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Brand */}
          <Link href="#home" className="flex items-center gap-3 w-fit group">
            <div className="w-9 h-9 rounded bg-accent text-black font-label font-bold text-xs flex items-center justify-center">
              {ROZEL_CONFIG.monogram}
            </div>
            <div>
              <strong className="block text-text-primary font-display font-bold tracking-wide">
                {ROZEL_CONFIG.name}
              </strong>
              <small className="block text-[9px] uppercase tracking-wider text-text-secondary">
                {ROZEL_CONFIG.roleShort}
              </small>
            </div>
          </Link>

          {/* Social / contact */}
          <div className="flex items-center gap-5 md:justify-center flex-wrap">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-accent transition-colors uppercase font-bold"
              >
                <Icon size={13} />
                <span>{label}</span>
              </a>
            ))}
          </div>

          {/* Local time & copyright */}
          <div className="flex flex-col sm:flex-row md:justify-end gap-3 sm:gap-6 text-[10px] uppercase tracking-wider">
            <span className="tabular-nums">{time || `Siem Reap · ${ROZEL_CONFIG.utcLabel}`}</span>
            <span>© {currentYear} {ROZEL_CONFIG.shortName}</span>
          </div>
        </div>

        {/* Section index rail — mirrors the navbar numbering */}
        <div className="mt-10 pt-6 border-t border-border flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] uppercase tracking-wider">
          {SECTION_LINKS.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="flex items-center gap-1.5 text-text-secondary hover:text-accent transition-colors"
            >
              <span className="font-mono text-accent font-bold tabular-nums">{section.num}</span>
              <span>{section.label}</span>
            </a>
          ))}
          <span className="ml-auto font-mono text-text-secondary normal-case tracking-normal">
            {ROZEL_CONFIG.coordinates}
          </span>
        </div>
      </div>
    </footer>
  );
}
