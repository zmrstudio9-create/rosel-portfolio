"use client";

import React, { useEffect, useState } from "react";
import { GitHubRepo } from "@/types";
import { GITHUB_FALLBACK_REPOS } from "@/lib/github";
import { ROZEL_CONFIG } from "@/data/config";
import { Github, Star, GitFork, ArrowUpRight, Radio } from "lucide-react";

export function GitHubShowcase() {
  const [repos, setRepos] = useState<GitHubRepo[]>(GITHUB_FALLBACK_REPOS);
  const [statusMessage, setStatusMessage] = useState<string>("Synchronizing with GitHub...");
  const [isFallback, setIsFallback] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function loadRepos() {
      try {
        const res = await fetch("/api/github");
        if (!res.ok) throw new Error("API route returned error");
        const data = await res.json();
        setRepos(data.repos);
        setStatusMessage(data.message);
        setIsFallback(data.isFallback);
      } catch (err) {
        setRepos(GITHUB_FALLBACK_REPOS);
        setStatusMessage("Local fallback data · GitHub is temporarily unavailable");
        setIsFallback(true);
      } finally {
        setLoading(false);
      }
    }

    loadRepos();
  }, []);

  return (
    <section id="github" className="py-16 sm:py-24 lg:py-28 border-t border-border">
      <div className="max-w-shell mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="flex items-center gap-2.5 font-label text-[11px] font-semibold uppercase tracking-[0.22em] text-text-secondary mb-5">
              <Github size={13} className="text-accent" />
              <span aria-hidden="true" className="h-px w-6 bg-accent/60" />
              <span>Open Source</span>
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl uppercase tracking-[-0.04em] leading-[1.02] text-text-primary">
              Latest from<br />
              <span className="text-accent">GitHub.</span>
            </h2>
          </div>
          <p className="max-w-md text-text-secondary text-base leading-relaxed">
            Public repositories synchronize directly via the GitHub API with local edge fallbacks for resilience.
          </p>
        </div>

        {/* Status Bar */}
        <div className="flex items-center justify-between flex-wrap gap-3 pb-4 mb-8 border-b border-border text-[10px] font-mono uppercase tracking-widest text-text-secondary">
          <a
            href={ROZEL_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-text-primary hover:text-accent font-bold transition-colors"
          >
            <Github size={14} />
            <span>@{ROZEL_CONFIG.githubUsername}</span>
          </a>

          <div className="flex items-center gap-2">
            <Radio size={12} className={isFallback ? "text-text-secondary" : "text-accent animate-pulse"} />
            <span>{loading ? "Synchronizing..." : statusMessage}</span>
          </div>
        </div>

        {/* Repositories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {repos.map((repo) => (
            <article
              key={repo.name}
              className="p-6 rounded glass-panel glass-panel-hover flex flex-col justify-between group"
            >
              <div>
                <span className="text-[9px] font-mono uppercase tracking-widest text-text-secondary block mb-3">
                  PUBLIC REPOSITORY
                </span>

                <h3 className="font-display font-bold text-xl uppercase tracking-tight text-text-primary group-hover:text-accent transition-colors mb-2">
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2"
                  >
                    <span>{repo.name}</span>
                    <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </h3>

                <p className="text-xs text-text-secondary line-clamp-3 leading-relaxed mb-6">
                  {repo.description || "Personal portfolio source code and ongoing developments."}
                </p>
              </div>

              <div className="pt-4 border-t border-border flex items-center justify-between text-[10px] font-label font-semibold uppercase text-text-secondary">
                <span className="flex items-center gap-1.5 text-text-primary">
                  <span className="w-2 h-2 rounded-full bg-accent" />
                  <span>{repo.language || "TypeScript"}</span>
                </span>

                <span className="flex items-center gap-1">
                  <Star size={12} className="text-accent" />
                  <span>{repo.stargazers_count || 0}</span>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
