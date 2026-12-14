"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ROZEL_CONFIG } from "@/data/config";
import { SectionEyebrow } from "@/components/ui/SectionHeading";
import { ArrowUpRight, Check, Clock, Mail, MapPin, Send } from "lucide-react";

const ENGAGEMENTS = [
  "Creative Design & Brand Systems",
  "AI Engineering & Desktop Tools",
  "Next.js / Telegram Mini Apps",
  "MikroTik & Windows Server Support",
  "Other Inquiries",
];

const fieldClass =
  "w-full rounded-2xl border border-[var(--border-strong)] bg-[var(--glass-fill)] px-4 py-3 text-[14px] text-text-primary outline-none transition-all duration-300 placeholder:text-text-secondary/60 focus:border-[var(--glass-border-hover)] focus:bg-[var(--glass-fill-hover)] focus:shadow-[0_0_0_4px_var(--accent-dim)]";

const labelClass =
  "mb-2 block font-label text-[10px] font-semibold uppercase tracking-[0.16em] text-text-secondary";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: ENGAGEMENTS[0],
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Please enter a valid email address.";
    if (formData.message.trim().length < 10)
      newErrors.message = "Please include at least 10 characters.";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const subject = encodeURIComponent(`[Portfolio Inquiry] ${formData.subject}`);
    const body = encodeURIComponent(
      `Hello Rozel,\n\n${formData.message.trim()}\n\nFrom: ${formData.name.trim()} (${formData.email.trim()})`,
    );

    setToastMessage("Preparing message in your email client…");
    setTimeout(() => {
      window.location.href = `mailto:${ROZEL_CONFIG.email}?subject=${subject}&body=${body}`;
    }, 400);

    setTimeout(() => setToastMessage(null), 4000);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[var(--border-subtle)] py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="ambient-glow ambient-glow-cyan pointer-events-none blur-3xl h-[640px] w-[640px] right-[-10%] top-[-15%] opacity-15"
      />
      <div
        aria-hidden="true"
        className="ambient-glow ambient-glow-cobalt pointer-events-none blur-3xl h-[420px] w-[420px] bottom-[-10%] left-[-6%] opacity-15"
      />

      <div className="relative z-10 mx-auto max-w-shell px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left narrative */}
          <div className="flex flex-col lg:col-span-5">
            <SectionEyebrow id="contact" />

            <h2 className="mb-6 text-[clamp(1.9rem,4vw,2.9rem)] font-bold leading-[1.12] tracking-tight text-text-primary">
              Have an idea?{" "}
              <span className="tahoe-gradient-text">Let&apos;s connect.</span>
            </h2>

            <p className="mb-8 text-[15px] leading-relaxed text-text-secondary sm:text-lg">
              Available for brand and print systems, local AI desktop tooling,
              Next.js and Telegram Mini App builds, and MikroTik / Windows Server
              infrastructure work.
            </p>

            <a
              href={`mailto:${ROZEL_CONFIG.email}`}
              className="group inline-flex w-fit items-center gap-3 break-all border-b border-[var(--glass-border-hover)] pb-2 text-[18px] font-semibold tracking-tight text-text-primary transition-colors hover:text-accent sm:text-[22px]"
            >
              <Mail size={20} className="shrink-0 text-accent" />
              <span>{ROZEL_CONFIG.email}</span>
              <ArrowUpRight
                size={18}
                className="shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            {/* Availability card */}
            <div className="liquid-glass mt-10 space-y-3 rounded-[28px] p-6 text-[13px] text-text-secondary">
              <div className="flex items-center gap-2.5">
                <MapPin size={14} className="shrink-0 text-accent" />
                <strong className="font-semibold tracking-tight text-text-primary">
                  {ROZEL_CONFIG.location}
                </strong>
                <span className="ml-auto font-label text-[11px] tabular-nums">
                  {ROZEL_CONFIG.coordinates}
                </span>
              </div>
              <div className="flex items-center gap-2.5 border-t border-[var(--border)] pt-3">
                <Clock size={14} className="shrink-0 text-accent" />
                <span>Local time</span>
                <strong className="ml-auto font-label text-[12px] tabular-nums text-text-primary">
                  {ROZEL_CONFIG.utcLabel}
                </strong>
              </div>
              <div className="flex items-center gap-2.5 border-t border-[var(--border)] pt-3">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span className="font-semibold tracking-tight text-text-primary">
                  {ROZEL_CONFIG.status}
                </span>
                <span className="ml-auto font-label text-[11px] uppercase tracking-[0.14em]">
                  Remote &amp; on-site
                </span>
              </div>
              <p className="border-t border-[var(--border)] pt-3 leading-relaxed">
                <strong className="font-semibold tracking-tight text-text-primary">
                  Direct communication:
                </strong>{" "}
                emails are answered personally within 24 hours. No intermediary
                forms or spam aggregators.
              </p>
            </div>
          </div>

          {/* Right — glass form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="liquid-glass-deep liquid-rim space-y-5 rounded-[32px] p-6 sm:p-9"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className={labelClass}>
                    Your name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(event) => setFormData({ ...formData, name: event.target.value })}
                    className={fieldClass}
                    placeholder="e.g. Alex Morgan"
                  />
                  {errors.name && (
                    <span className="mt-1.5 block text-[12px] text-rose-400">{errors.name}</span>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className={labelClass}>
                    Email address
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(event) => setFormData({ ...formData, email: event.target.value })}
                    className={fieldClass}
                    placeholder="alex@domain.com"
                  />
                  {errors.email && (
                    <span className="mt-1.5 block text-[12px] text-rose-400">{errors.email}</span>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="subject" className={labelClass}>
                  Engagement type
                </label>
                <select
                  id="subject"
                  value={formData.subject}
                  onChange={(event) => setFormData({ ...formData, subject: event.target.value })}
                  className={`${fieldClass} appearance-none`}
                >
                  {ENGAGEMENTS.map((option) => (
                    <option key={option} value={option} className="bg-surface-card text-text-primary">
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="message" className={labelClass}>
                  Project scope or message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(event) => setFormData({ ...formData, message: event.target.value })}
                  className={`${fieldClass} resize-none`}
                  placeholder="Tell me about what you are building…"
                />
                {errors.message && (
                  <span className="mt-1.5 block text-[12px] text-rose-400">{errors.message}</span>
                )}
              </div>

              <button
                type="submit"
                className="tahoe-btn flex h-[52px] w-full items-center justify-center gap-2 text-[14px] font-semibold tracking-tight"
              >
                <span>Prepare Email</span>
                <Send size={16} />
              </button>

              <p className="text-center text-[12px] text-text-secondary">
                This form prepares a direct message in your mail client. No personal data is stored
                on third-party servers.
              </p>
            </form>
          </div>
        </div>
      </div>

      {/* Floating glass toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="liquid-glass-deep fixed bottom-6 right-6 z-50 flex max-w-[calc(100vw-3rem)] items-center gap-3 rounded-full border-[var(--glass-border-hover)] px-5 py-3 text-[13px] font-medium tracking-tight text-text-primary"
          >
            <Check size={16} className="shrink-0 text-emerald-400" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
