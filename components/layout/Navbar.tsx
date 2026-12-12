"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "@/components/providers/ThemeProvider";
import { Sun, Moon, ArrowUpRight, Menu, X } from "lucide-react";
import { ROZEL_CONFIG, SECTION_LINKS } from "@/data/config";

/** Navbar indices come from the same map every section eyebrow renders. */
const NAV_LINKS = SECTION_LINKS.map((s) => ({
  href: `#${s.id}`,
  label: s.label,
  num: s.num,
}));

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.href.substring(1));

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      let current = "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 200) current = id;
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "nav-scrolled border-b border-white/10 shadow-[0_10px_40px_-24px_rgba(0,0,0,0.9)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-shell mx-auto px-5 sm:px-8 lg:px-12 h-[76px] flex items-center justify-between gap-6">
        {/* Brand */}
        <Link href="#home" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 rounded glass-panel glass-panel-hover flex items-center justify-center">
            <span className="font-label font-bold text-sm tracking-tight text-text-primary">
              {ROZEL_CONFIG.monogram}
            </span>
            <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-extrabold text-base tracking-wider text-text-primary">
              {ROZEL_CONFIG.name}
            </span>
            <span className="font-label text-[9px] font-semibold tracking-widest text-text-secondary uppercase">
              {ROZEL_CONFIG.roleShort}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-1" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "true" : undefined}
                className={`relative py-2 px-2.5 flex items-baseline gap-1.5 font-label text-xs font-semibold uppercase tracking-wider transition-colors hover:text-text-primary ${
                  isActive ? "text-text-primary" : "text-text-secondary"
                }`}
              >
                <span className="text-[9px] font-mono text-accent font-bold tabular-nums">
                  {link.num}
                </span>
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-2.5 right-2.5 h-0.5 bg-accent transition-transform duration-300 origin-left ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="w-10 h-10 rounded glass-panel glass-panel-hover flex items-center justify-center text-text-primary"
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          >
            {theme === "dark" ? (
              <Sun size={17} strokeWidth={1.8} />
            ) : (
              <Moon size={17} strokeWidth={1.8} />
            )}
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2 h-10 px-4 rounded glass-panel glass-panel-hover text-text-primary hover:bg-accent hover:text-black font-label text-xs font-bold uppercase tracking-wider transition-all duration-200 group"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight
              size={14}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden w-10 h-10 rounded glass-panel glass-panel-hover flex items-center justify-center text-text-primary"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden fixed inset-x-0 top-[76px] bottom-0 bg-background/95 backdrop-blur-2xl border-t border-border p-6 flex flex-col justify-between overflow-y-auto">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-3.5 border-b border-border flex items-baseline gap-3 text-2xl font-display font-bold uppercase tracking-tight transition-colors ${
                    isActive ? "text-accent" : "text-text-primary hover:text-accent"
                  }`}
                >
                  <span className="font-mono text-xs text-accent font-bold tabular-nums">
                    {link.num}
                  </span>
                  <span>{link.label}</span>
                </a>
              );
            })}
          </div>

          <div className="pt-6 pb-8">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full h-12 rounded bg-accent text-black font-label text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight size={16} />
            </a>
            <p className="mt-4 text-center text-[10px] font-label uppercase tracking-widest text-text-secondary">
              {ROZEL_CONFIG.locationShort} · {ROZEL_CONFIG.coordinates}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
