"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { GitHubRepo } from "@/types";
import { GITHUB_FALLBACK_REPOS } from "@/lib/github";
import { ROZEL_CONFIG } from "@/data/config";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowUpRight, GitFork, Github, Radio, Star } from "lucide-react";

export function GitHubShowcase() {
  const [repos, setRepos] = useState<GitHubRepo[]>(GITHUB_FALLBACK_REPOS);
  const [statusMessage, setStatusMessage] = useState<string>("Synchronizing with GitHub…");
  const [isFallback, setIsFallback] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let cancelled = false;

    async function loadRepos() {
      try {
        const res = await fetch("/api/github");
        if (!res.ok) throw new Error("API route returned error");
        const data = await res.json();
        if (cancelled) return;
        setRepos(data.repos);
        setStatusMessage(data.message);
        setIsFallback(data.isFallback);
      } catch {
        if (cancelled) return;
        setRepos(GITHUB_FALLBACK_REPOS);
        setStatusMessage("Local fallback data · GitHub is temporarily unavailable");
        setIsFallback(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadRepos();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section
      id="github"
      className="relative overflow-x-clip border-t border-[var(--border-subtle)] py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="ambient-glow ambient-glow-cobalt pointer-events-none blur-3xl h-[440px] w-[440px] left-[-8%] top-[20%] opacity-15"
      />

      <div className="relative z-10 mx-auto max-w-shell px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="github"
          eyebrowLabel="Open Source"
          title={
            <>
              Latest from{" "}
              <span className="tahoe-gradient-text">GitHub.</span>
            </>
          }
          lead="Public repositories synchronize through the GitHub API with one-hour ISR caching and a local edge fallback for resilience."
        />

        {/* Status rail */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-full border border-[var(--glass-border)] bg-[var(--glass-fill)] px-5 py-3 text-[12px] backdrop-blur-xl backdrop-saturate-150">
          <a
            href={ROZEL_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-semibold tracking-tight text-text-primary transition-colors hover:text-accent"
          >
            <Github size={15} className="text-accent" />
            <span className="font-label">@{ROZEL_CONFIG.githubUsername}</span>
            <ArrowUpRight size={13} className="text-text-secondary" />
          </a>

          <div className="flex items-center gap-2 font-label text-[11px] uppercase tracking-[0.12em] text-text-secondary">
            <Radio size={13} className={isFallback ? "text-text-secondary" : "animate-pulse text-emerald-400"} />
            <span>{loading ? "Synchronizing…" : statusMessage}</span>
          </div>
        </div>

        {/* Repository cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {repos.map((repo, idx) => (
            <motion.article
              key={repo.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="liquid-glass hover-lift group flex flex-col justify-between rounded-[28px] p-6"
            >
              <div>
                <span className="mb-3 block font-label text-[9.5px] uppercase tracking-[0.16em] text-text-secondary">
                  {repo.fork ? "Forked repository" : "Public repository"}
                </span>

                <h3 className="mb-2 text-[19px] font-bold tracking-tight text-text-primary transition-colors group-hover:text-accent">
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2"
                  >
                    <span className="truncate">{repo.name}</span>
                    <ArrowUpRight
                      size={15}
                      className="shrink-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                  </a>
                </h3>

                <p className="mb-6 line-clamp-3 text-[13px] leading-relaxed text-text-secondary">
                  {repo.description || "Personal portfolio source code and ongoing development."}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-[var(--border)] pt-4 text-[11.5px] text-text-secondary">
                <span className="flex items-center gap-2 text-text-primary">
                  <span className="h-2 w-2 rounded-full bg-[image:var(--accent-gradient)]" />
                  <span className="font-label">{repo.language || "TypeScript"}</span>
                </span>

                <span className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5">
                    <GitFork size={13} />
                    <span className="font-label tabular-nums">{repo.fork ? 1 : 0}</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Star size={13} className="text-accent" />
                    <span className="font-label tabular-nums">{repo.stargazers_count || 0}</span>
                  </span>
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
