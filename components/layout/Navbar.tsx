"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "@/components/providers/ThemeProvider";
import { Sun, Moon, ArrowUpRight, Menu, X } from "lucide-react";
import { ROZEL_CONFIG } from "@/data/config";

const NAV_LINKS = [
  { href: "#about", label: "About", num: "01" },
  { href: "#expertise", label: "Expertise", num: "02" },
  { href: "#projects", label: "Projects", num: "03" },
  { href: "#design", label: "Design", num: "04" },
  { href: "#networking", label: "Networking", num: "05" },
  { href: "#experience", label: "Experience", num: "06" },
  { href: "#contact", label: "Contact", num: "07" },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Section spy
      const sections = NAV_LINKS.map((link) => link.href.substring(1));
      for (const section of sections.reverse()) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "nav-scrolled backdrop-blur-xl border-b border-border"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 h-[76px] flex items-center justify-between gap-6">
        {/* Brand */}
        <Link href="#home" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 rounded border border-border bg-surface flex items-center justify-center transition-colors group-hover:border-accent">
            <span className="font-label font-bold text-sm tracking-tight text-text-primary">RZ</span>
            <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_8px_#D9FF00]" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-extrabold text-base tracking-wider text-text-primary">
              {ROZEL_CONFIG.name}
            </span>
            <span className="font-label text-[9px] font-semibold tracking-widest text-text-secondary uppercase">
              Creative Technologist
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-7" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-2 flex items-baseline gap-1.5 font-label text-xs font-semibold uppercase tracking-wider transition-colors hover:text-text-primary ${
                  isActive ? "text-text-primary" : "text-text-secondary"
                }`}
              >
                <span className="text-[9px] font-mono text-accent opacity-60">{link.num}</span>
                <span>{link.label}</span>
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="w-10 h-10 rounded border border-border bg-surface flex items-center justify-center text-text-primary hover:border-accent transition-colors"
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          >
            {theme === "dark" ? <Sun size={17} strokeWidth={1.8} /> : <Moon size={17} strokeWidth={1.8} />}
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2 h-10 px-4 rounded border border-border bg-surface text-text-primary hover:bg-accent hover:text-black hover:border-accent font-label text-xs font-bold uppercase tracking-wider transition-all duration-200 group"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          {/* Mobile hamburger button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden w-10 h-10 rounded border border-border bg-surface flex items-center justify-center text-text-primary hover:border-accent transition-colors"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden fixed inset-x-0 top-[76px] bottom-0 bg-[#0B0D0E]/98 backdrop-blur-2xl border-t border-border p-6 flex flex-col justify-between overflow-y-auto">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 border-b border-border flex items-baseline gap-3 text-2xl font-display font-bold uppercase tracking-tight text-text-primary hover:text-accent transition-colors"
              >
                <span className="font-mono text-xs text-accent">{link.num}</span>
                <span>{link.label}</span>
              </a>
            ))}
          </div>

          <div className="pt-6">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full h-12 rounded bg-accent text-black font-label text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
