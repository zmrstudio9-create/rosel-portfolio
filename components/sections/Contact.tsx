"use client";

import React, { useState } from "react";
import { ROZEL_CONFIG } from "@/data/config";
import { SectionEyebrow } from "@/components/ui/SectionHeading";
import { ArrowUpRight, Mail, Send, Check, MapPin, Clock } from "lucide-react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Creative Design",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Please enter a valid email address.";
    if (formData.message.trim().length < 10) newErrors.message = "Please include at least 10 characters.";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const subject = encodeURIComponent(`[Portfolio Inquiry] ${formData.subject}`);
    const body = encodeURIComponent(
      `Hello Rozel,\n\n${formData.message.trim()}\n\nFrom: ${formData.name.trim()} (${formData.email.trim()})`
    );

    setToastMessage("Preparing message in your email client...");
    setTimeout(() => {
      window.location.href = `mailto:${ROZEL_CONFIG.email}?subject=${subject}&body=${body}`;
    }, 400);

    setTimeout(() => setToastMessage(null), 4000);
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 lg:py-28 border-t border-border bg-surface relative overflow-hidden"
    >
      {/* ambient depth behind the form */}
      <div
        aria-hidden="true"
        className="ambient-glow ambient-glow-lime blur-3xl opacity-15 w-[640px] h-[640px] -top-40 right-[-10%]"
      />

      <div className="relative z-10 max-w-shell mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Narrative */}
          <div className="lg:col-span-5 flex flex-col">
            <SectionEyebrow id="contact" />

            <h2 className="font-display font-bold text-4xl sm:text-5xl uppercase tracking-[-0.04em] leading-[1.02] text-text-primary mb-6">
              Have an idea?<br />
              <span className="text-accent">Let&apos;s connect.</span>
            </h2>

            <p className="text-text-secondary text-base sm:text-lg leading-relaxed mb-8">
              Available for brand and print systems, local AI desktop tooling, Next.js and Telegram Mini App builds, and MikroTik / Windows Server infrastructure work.
            </p>

            <a
              href={`mailto:${ROZEL_CONFIG.email}`}
              className="inline-flex items-center gap-3 text-lg sm:text-2xl font-label font-bold text-text-primary hover:text-accent pb-2 border-b-2 border-accent w-fit transition-colors group break-all"
            >
              <Mail size={22} className="text-accent shrink-0" />
              <span>{ROZEL_CONFIG.email}</span>
              <ArrowUpRight size={20} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 shrink-0" />
            </a>

            {/* Availability card */}
            <div className="mt-10 p-5 rounded glass-panel space-y-3 text-xs text-text-secondary">
              <div className="flex items-center gap-2">
                <MapPin size={13} className="text-accent shrink-0" />
                <strong className="text-text-primary uppercase font-label">{ROZEL_CONFIG.location}</strong>
                <span className="font-mono text-[10px] tabular-nums ml-auto">{ROZEL_CONFIG.coordinates}</span>
              </div>
              <div className="flex items-center gap-2 pt-1 border-t border-border">
                <Clock size={13} className="text-accent shrink-0" />
                <span>Local time</span>
                <strong className="text-text-primary font-mono ml-auto tabular-nums">{ROZEL_CONFIG.utcLabel}</strong>
              </div>
              <p className="pt-2 border-t border-border leading-relaxed">
                <strong className="text-text-primary uppercase">Direct communication:</strong> emails are
                answered personally within 24 hours. No intermediary forms or spam aggregators.
              </p>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-8 sm:p-10 rounded glass-deep space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-[10px] font-label font-bold uppercase tracking-widest text-text-secondary mb-2">
                    Your Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full pb-3 bg-transparent border-b border-border focus:border-accent text-text-primary outline-none font-body text-sm transition-colors"
                    placeholder="e.g. Alex Morgan"
                  />
                  {errors.name && <span className="text-red-400 text-xs mt-1 block">{errors.name}</span>}
                </div>

                <div>
                  <label htmlFor="email" className="block text-[10px] font-label font-bold uppercase tracking-widest text-text-secondary mb-2">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full pb-3 bg-transparent border-b border-border focus:border-accent text-text-primary outline-none font-body text-sm transition-colors"
                    placeholder="alex@domain.com"
                  />
                  {errors.email && <span className="text-red-400 text-xs mt-1 block">{errors.email}</span>}
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-[10px] font-label font-bold uppercase tracking-widest text-text-secondary mb-2">
                  Project Engagement Type
                </label>
                <select
                  id="subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full pb-3 bg-transparent border-b border-border focus:border-accent text-text-primary outline-none font-body text-sm transition-colors"
                >
                  <option value="Creative Design" className="bg-surface text-text-primary">Creative Design &amp; Brand Systems</option>
                  <option value="AI Application" className="bg-surface text-text-primary">AI Engineering &amp; Desktop Tools</option>
                  <option value="Web Development" className="bg-surface text-text-primary">Next.js / Telegram Mini Apps</option>
                  <option value="Networking & IT" className="bg-surface text-text-primary">MikroTik &amp; Windows Server Support</option>
                  <option value="Other Inquiries" className="bg-surface text-text-primary">Other Inquiries</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-[10px] font-label font-bold uppercase tracking-widest text-text-secondary mb-2">
                  Project Scope or Message *
                </label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full pb-3 bg-transparent border-b border-border focus:border-accent text-text-primary outline-none font-body text-sm transition-colors resize-none"
                  placeholder="Tell me about what you are building..."
                />
                {errors.message && <span className="text-red-400 text-xs mt-1 block">{errors.message}</span>}
              </div>

              <button
                type="submit"
                className="w-full h-12 rounded bg-accent text-black font-label text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_24px_var(--accent-glow)] hover:bg-accent-hover transition-colors"
              >
                <span>Prepare Email</span>
                <Send size={15} />
              </button>

              <p className="text-[11px] text-text-secondary text-center">
                This form prepares a direct message in your mail client. No personal data is stored on third-party servers.
              </p>
            </form>
          </div>
        </div>
      </div>

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-50 px-5 py-3 rounded glass-deep border-[var(--glass-border-hover)] text-text-primary font-label text-xs font-bold shadow-2xl flex items-center gap-3 max-w-[calc(100vw-3rem)]"
        >
          <Check size={16} className="text-accent shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </section>
  );
}
