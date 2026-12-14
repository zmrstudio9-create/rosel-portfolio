"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { PROJECTS, PROJECT_FILTERS } from "@/data/projects";
import type { Project } from "@/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  ArrowUpRight,
  Clapperboard,
  Cpu,
  ExternalLink,
  Github,
  Layers,
  Sparkles,
  Volume2,
  X,
} from "lucide-react";

const STAGE_ICONS = [
  <Layers key="a" size={15} />,
  <Cpu key="b" size={15} />,
  <Volume2 key="c" size={15} />,
  <Clapperboard key="d" size={15} />,
];

export function Projects() {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  useEffect(() => {
    if (!activeModalProject) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveModalProject(null);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activeModalProject]);

  const filteredProjects = PROJECTS.filter(
    (p) => selectedFilter === "all" || p.categories.includes(selectedFilter),
  );

  return (
    <section
      id="projects"
      className="relative overflow-x-clip border-t border-[var(--border-subtle)] py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="ambient-glow ambient-glow-cyan pointer-events-none blur-3xl h-[480px] w-[480px] left-[-8%] top-10 opacity-15"
      />

      <div className="relative z-10 mx-auto max-w-shell px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="projects"
          title={
            <>
              Projects with{" "}
              <span className="tahoe-gradient-text">purpose.</span>
            </>
          }
          lead="Verified production builds and active engineering systems. Every project carries full case-study documentation and a dedicated page."
        />

        {/* Floating glass filter pills */}
        <div
          className="mb-10 flex flex-wrap items-center gap-2.5"
          role="group"
          aria-label="Filter projects"
        >
          {PROJECT_FILTERS.map((filter) => {
            const isActive = selectedFilter === filter.id;
            const count =
              filter.id === "all"
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.categories.includes(filter.id)).length;

            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setSelectedFilter(filter.id)}
                aria-pressed={isActive}
                className={`liquid-glass-pill relative flex items-center gap-2 px-4 py-2 text-[13px] font-medium tracking-tight transition-all duration-300 ${
                  isActive
                    ? "!bg-[var(--glass-active-pill)] text-text-primary"
                    : "text-text-secondary hover:text-text-primary"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeProjectFilter"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-[image:var(--accent-gradient)] opacity-20 ring-1 ring-[var(--glass-active-ring)]"
                  />
                )}
                <span className="relative">{filter.label}</span>
                <span
                  className={`relative font-label text-[10px] tabular-nums ${
                    isActive ? "text-accent" : "opacity-60"
                  }`}
                >
                  {String(count).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>

        {/* Project cards */}
        <motion.div layout className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="liquid-glass hover-lift group flex flex-col justify-between overflow-hidden rounded-[28px]"
              >
                {/* Glass cover */}
                <div className="relative flex min-h-[260px] items-center justify-center overflow-hidden border-b border-[var(--border)] p-8 sm:min-h-[300px]">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[radial-gradient(120%_100%_at_50%_0%,rgba(255,255,255,0.07),transparent_60%)]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-tech-grid-sm opacity-40" />

                  {project.visual === "ai" ? (
                    <>
                      <div className="absolute h-72 w-72 rounded-full border border-[var(--border-strong)] bg-[radial-gradient(circle_at_50%_50%,var(--accent-dim),transparent_70%)] shadow-[0_0_90px_-30px_var(--accent-glow)] transition-transform duration-700 group-hover:scale-110" />
                      <div className="absolute h-44 w-44 rounded-full border border-[var(--border)] transition-transform duration-1000 group-hover:scale-125" />
                    </>
                  ) : (
                    <div className="absolute inset-10 rounded-[32px] border border-[var(--border)] bg-[var(--glass-chip-bg)] transition-colors duration-500 group-hover:border-[var(--glass-border-hover)]" />
                  )}

                  <span className="tahoe-monogram relative z-10 text-[52px] font-extrabold tracking-tight transition-transform duration-500 group-hover:scale-105">
                    {project.monogram}
                  </span>

                  {project.statusBadge && (
                    <div className="absolute left-4 top-4 z-10">
                      <span className="liquid-glass-pill inline-flex items-center gap-1.5 px-3 py-1.5 font-label text-[9.5px] font-semibold uppercase tracking-[0.14em] text-text-primary">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                        {project.statusBadge}
                      </span>
                    </div>
                  )}

                  <div className="absolute right-4 top-4 z-10">
                    <span className="liquid-glass-pill px-3 py-1.5 font-label text-[10px] uppercase tracking-[0.12em] text-text-secondary">
                      {project.categoryLabel}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <div className="mb-2.5 flex items-center justify-between gap-3 font-label text-[10px] uppercase tracking-[0.14em] text-text-secondary">
                      <span className="truncate">{project.role}</span>
                      <span className="shrink-0 tabular-nums">{project.year}</span>
                    </div>

                    <h3 className="mb-3 text-[22px] font-bold tracking-tight text-text-primary transition-colors duration-300 group-hover:text-accent sm:text-[26px]">
                      {project.title}
                    </h3>

                    <p className="mb-6 text-[14px] leading-relaxed text-text-secondary">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-5">
                    <div className="flex flex-wrap items-center gap-2">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[var(--border)] bg-[var(--glass-chip-bg)] px-2.5 py-1 font-label text-[9.5px] uppercase tracking-[0.1em] text-text-secondary"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="font-label text-[10px] text-text-secondary">
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveModalProject(project)}
                        className="liquid-glass-pill inline-flex items-center gap-1.5 px-4 py-2 text-[12.5px] font-semibold tracking-tight text-text-primary transition-colors"
                      >
                        <span>Case Study</span>
                        <ArrowUpRight size={13} />
                      </button>

                      <Link
                        href={`/projects/${project.slug}`}
                        className="liquid-glass-pill grid h-9 w-9 place-items-center text-text-secondary transition-colors hover:text-accent"
                        title="Open dedicated project page"
                        aria-label={`Open the ${project.title} case study page`}
                      >
                        <ExternalLink size={15} />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))
          ) : (
            <div className="liquid-glass col-span-full rounded-[28px] p-16 text-center">
              <strong className="mb-2 block text-[17px] font-semibold tracking-tight text-text-primary">
                No published work in this category yet
              </strong>
              <p className="text-sm text-text-secondary">
                Selected work is only listed once the build is verifiable.
              </p>
            </div>
          )}
        </motion.div>
      </div>

      {/* Liquid Glass case-study modal */}
      <AnimatePresence>
        {activeModalProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeModalProject.title} case study`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="glass-scrim fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-4 sm:items-center sm:p-6"
            onClick={() => setActiveModalProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="liquid-glass-deep liquid-rim relative my-8 w-full max-w-3xl rounded-[28px] p-6 sm:p-10"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveModalProject(null)}
                className="liquid-glass-pill absolute right-5 top-5 grid h-9 w-9 place-items-center text-text-secondary transition-colors hover:text-text-primary"
                aria-label="Close dialog"
              >
                <X size={18} />
              </button>

              <span className="mb-2 block font-label text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                {activeModalProject.categoryLabel} · {activeModalProject.year}
              </span>

              <h2 className="mb-6 pr-12 text-[28px] font-bold tracking-tight text-text-primary sm:text-[38px]">
                {activeModalProject.title}
              </h2>

              {activeModalProject.statusBadge && (
                <div className="mb-6 inline-flex items-center gap-2 px-3 py-1.5 liquid-glass-pill font-label text-[10px] font-semibold uppercase tracking-[0.14em] text-text-primary">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {activeModalProject.statusBadge}
                </div>
              )}

              <div className="mb-6 flex flex-wrap items-center gap-2 border-b border-[var(--border)] pb-6">
                {activeModalProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[var(--border)] bg-[var(--glass-chip-bg)] px-3 py-1 font-label text-[10px] uppercase tracking-[0.1em] text-text-primary"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="space-y-6 text-[14px] leading-relaxed text-text-secondary">
                {[
                  { title: "Overview", body: activeModalProject.caseStudy.overview },
                  { title: "Challenge", body: activeModalProject.caseStudy.challenge },
                  {
                    title: "Solution & architecture",
                    body: activeModalProject.caseStudy.solution,
                  },
                ].map((block) => (
                  <div key={block.title}>
                    <h4 className="mb-1.5 text-[13px] font-semibold tracking-tight text-text-primary">
                      {block.title}
                    </h4>
                    <p>{block.body}</p>
                  </div>
                ))}

                {/* Pipeline */}
                {activeModalProject.caseStudy.pipeline && (
                  <div className="liquid-glass-inset space-y-3 rounded-[24px] border border-white/10 p-5">
                    <span className="font-label text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                      Processing pipeline
                    </span>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {activeModalProject.caseStudy.pipeline.map((stage, i) => (
                        <div
                          key={stage.step}
                          className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5"
                        >
                          <span className="mt-0.5 shrink-0 text-accent">
                            {STAGE_ICONS[i % STAGE_ICONS.length]}
                          </span>
                          <div className="min-w-0">
                            <span className="block font-label text-[9.5px] font-bold tabular-nums text-accent">
                              STEP {stage.step}
                            </span>
                            <strong className="block text-[13px] font-semibold tracking-tight text-text-primary">
                              {stage.title}
                            </strong>
                            <span className="block font-label text-[10.5px] text-text-secondary">
                              {stage.engine}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Node flow (non-pipeline projects) */}
                {activeModalProject.caseStudy.architecture &&
                  !activeModalProject.caseStudy.pipeline && (
                    <div className="liquid-glass-inset space-y-3 rounded-[24px] border border-white/10 p-5">
                      <span className="font-label text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                        System flow
                      </span>
                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                        {activeModalProject.caseStudy.architecture.nodes.map((node) => (
                          <div
                            key={node.id}
                            className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5"
                          >
                            <small className="block font-label text-[9.5px] font-bold text-accent">
                              {node.id}
                            </small>
                            <strong className="mt-0.5 block text-[13px] font-semibold tracking-tight text-text-primary">
                              {node.label}
                            </strong>
                            <span className="mt-0.5 block text-[11px] text-text-secondary">
                              {node.sub}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                {/* Metrics */}
                {activeModalProject.metrics && (
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {activeModalProject.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="liquid-glass-inset rounded-2xl border border-white/10 p-3.5"
                      >
                        <small className="mb-1 block font-label text-[9px] uppercase tracking-[0.12em] text-text-secondary">
                          {metric.label}
                        </small>
                        <strong className="block text-[12px] font-semibold leading-snug tracking-tight text-text-primary">
                          {metric.value}
                        </strong>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex flex-col gap-3 rounded-[24px] border border-white/10 bg-white/[0.04] p-4 text-[13px] sm:flex-row sm:items-center">
                  <span className="flex items-center gap-2">
                    <Sparkles size={14} className="shrink-0 text-accent" />
                    <span className="font-semibold text-text-primary">Status:</span>
                    <span className="text-text-secondary">
                      {activeModalProject.caseStudy.status}
                    </span>
                  </span>

                  <div className="flex items-center gap-4 sm:ml-auto">
                    {activeModalProject.githubUrl && (
                      <a
                        href={activeModalProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-[12px] font-semibold text-text-secondary transition-colors hover:text-accent"
                      >
                        <Github size={13} /> Code
                      </a>
                    )}
                    <Link
                      href={`/projects/${activeModalProject.slug}`}
                      className="flex items-center gap-1 text-[12px] font-semibold text-accent hover:underline"
                    >
                      Full case study <ArrowUpRight size={13} />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
