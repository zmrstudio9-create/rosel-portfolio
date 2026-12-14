"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { useTheme } from "@/components/providers/ThemeProvider";
import { ROZEL_CONFIG, SECTION_LINKS } from "@/data/config";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";

/** Dock indices come from the same map every section eyebrow renders. */
const NAV_LINKS = SECTION_LINKS.map((s) => ({
  id: s.id,
  href: `/#${s.id}`,
  label: s.label,
  num: s.num,
}));

const spring = { type: "spring" as const, stiffness: 420, damping: 34, mass: 0.7 };
const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const progress = useSpring(useScroll().scrollYProgress, { stiffness: 180, damping: 30, mass: 0.4 });

  useEffect(() => {
    const ids = NAV_LINKS.map((link) => link.id);

    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 220) current = id;
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <>
      {/* Tahoe scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-[image:var(--accent-gradient)]"
      />

      {/* ---------------------------------------------------------- */}
      {/* Floating Liquid Glass dock                                  */}
      {/* ---------------------------------------------------------- */}
      <header
        className={`fixed top-4 left-1/2 z-50 w-[min(calc(100%-1.5rem),64rem)] -translate-x-1/2 transition-[transform,box-shadow,background-color] duration-500 ease-out ${
          scrolled ? "scale-[0.985]" : "scale-1"
        }`}
      >
        <div className="liquid-glass-deep liquid-rim flex items-center gap-2 rounded-full px-3 py-2.5 sm:px-4 sm:gap-3">
          {/* Brand */}
          <Link
            href="/#home"
            onClick={closeMenu}
            className="group flex shrink-0 items-center gap-2.5 rounded-full py-0.5 pr-1 pl-0.5"
            aria-label={`${ROZEL_CONFIG.name} — back to top`}
          >
            <span className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-full bg-[image:var(--accent-gradient)] text-[11px] font-extrabold tracking-tight text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.5)]">
              {ROZEL_CONFIG.monogram}
              <span className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <span className="absolute -inset-y-4 left-0 w-6 rotate-12 bg-white/40 blur-[6px] animate-sheen" />
              </span>
            </span>
            <span className="hidden min-w-0 flex-col leading-none whitespace-nowrap xl:flex">
              <span className="text-[13px] font-bold tracking-tight text-text-primary">
                {ROZEL_CONFIG.name}
              </span>
              <span className="mt-1 font-label text-[9px] uppercase tracking-[0.16em] text-text-secondary">
                {ROZEL_CONFIG.roleShort}
              </span>
            </span>
          </Link>

          <span aria-hidden="true" className="hidden h-6 w-px bg-[var(--border-strong)] xl:block" />

          {/* Desktop navigation with a shared sliding glass highlight */}
          <nav
            className="hidden flex-1 items-center gap-0.5 lg:flex"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative flex items-center gap-1.5 rounded-full px-2 py-2 text-[13px] font-medium tracking-tight transition-colors duration-300 ${
                    isActive
                      ? "text-text-primary"
                      : "text-text-secondary hover:text-text-primary"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={spring}
                      className="absolute inset-0 rounded-full bg-[var(--glass-active-pill)] shadow-[inset_0_1px_0_0_var(--glass-spec)] ring-1 ring-[var(--glass-active-ring)]"
                    />
                  )}
                  <span className="relative font-label text-[9px] font-bold tabular-nums text-accent">
                    {link.num}
                  </span>
                  <span className="relative">{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <button
              type="button"
              onClick={toggleTheme}
              className="liquid-glass-pill grid h-9 w-9 place-items-center text-text-primary"
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
                  transition={{ duration: 0.22 }}
                  className="grid place-items-center"
                >
                  {theme === "dark" ? (
                    <Sun size={16} strokeWidth={1.9} />
                  ) : (
                    <Moon size={16} strokeWidth={1.9} />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>

            <Link
              href="/#contact"
              className="tahoe-btn hidden h-9 items-center gap-1.5 whitespace-nowrap px-4 text-[12px] font-semibold tracking-tight md:inline-flex"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight size={14} />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="liquid-glass-pill grid h-9 w-9 place-items-center text-text-primary lg:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>
      </header>

      {/* ---------------------------------------------------------- */}
      {/* Mobile glass sheet                                          */}
      {/* ---------------------------------------------------------- */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="glass-scrim fixed inset-0 z-40 lg:hidden"
            onClick={closeMenu}
          >
            <motion.nav
              initial={{ y: -16, opacity: 0, scale: 0.97 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -16, opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3, ease: EASE }}
              onClick={(event) => event.stopPropagation()}
              className="liquid-glass-deep mx-3 mt-[5.25rem] flex flex-col gap-1.5 rounded-[28px] p-4"
              aria-label="Mobile navigation"
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeMenu}
                    className={`flex items-center justify-between gap-3 rounded-2xl px-4 py-3.5 text-base font-medium tracking-tight transition-colors ${
                      isActive
                        ? "bg-[var(--glass-active-pill)] text-text-primary ring-1 ring-[var(--glass-active-ring)]"
                        : "text-text-secondary hover:bg-[var(--glass-chip-bg)] hover:text-text-primary"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-label text-[10px] font-bold tabular-nums text-accent">
                        {link.num}
                      </span>
                      <span>{link.label}</span>
                    </span>
                    <ArrowUpRight size={15} className="opacity-50" />
                  </Link>
                );
              })}

              <Link
                href="/#contact"
                onClick={closeMenu}
                className="tahoe-btn mt-2 flex h-12 items-center justify-center gap-2 text-[13px] font-semibold"
              >
                <span>Start a Project</span>
                <ArrowUpRight size={15} />
              </Link>

              <p className="mt-3 text-center font-label text-[10px] uppercase tracking-[0.16em] text-text-secondary">
                {ROZEL_CONFIG.locationShort} · {ROZEL_CONFIG.coordinates}
              </p>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
