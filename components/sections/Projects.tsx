"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PROJECTS, PROJECT_FILTERS } from "@/data/projects";
import { Project } from "@/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  ArrowUpRight,
  ExternalLink,
  X,
  Sparkles,
  Github,
  Layers,
  Cpu,
  Volume2,
  Clapperboard,
} from "lucide-react";

const STAGE_ICONS = [<Layers key="a" size={16} />, <Cpu key="b" size={16} />, <Volume2 key="c" size={16} />, <Clapperboard key="d" size={16} />];

export function Projects() {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const filteredProjects = PROJECTS.filter(
    (p) => selectedFilter === "all" || p.categories.includes(selectedFilter)
  );

  return (
    <section id="projects" className="py-16 sm:py-24 lg:py-28 border-t border-border overflow-x-clip relative">
      <div
        aria-hidden="true"
        className="ambient-glow ambient-glow-lime blur-3xl opacity-15 w-[480px] h-[480px] top-10 left-[-8%]"
      />

      <div className="relative z-10 max-w-shell mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="projects"
          title={
            <>
              Projects with<br />
              <span className="text-accent">purpose.</span>
            </>
          }
          lead="Verified production builds and active engineering systems. Every project carries full case-study documentation and a dedicated page."
        />

        {/* Filter bar */}
        <div
          className="flex items-center flex-wrap gap-2.5 mb-10"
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
                onClick={() => setSelectedFilter(filter.id)}
                aria-pressed={isActive}
                className={`px-4 py-2 rounded-full font-label text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
                  isActive
                    ? "bg-accent text-black shadow-[0_0_24px_-8px_var(--accent-glow)]"
                    : "glass-panel glass-panel-hover text-text-secondary hover:text-text-primary"
                }`}
              >
                {filter.label}
                <span
                  className={`text-[9px] font-mono tabular-nums ${
                    isActive ? "text-black/60" : "opacity-60"
                  }`}
                >
                  {String(count).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project) => (
              <article
                key={project.id}
                className="rounded glass-panel glass-panel-hover overflow-hidden flex flex-col justify-between group"
              >
                {/* Visual cover */}
                <div className="relative min-h-[300px] sm:min-h-[340px] flex items-center justify-center p-8 overflow-hidden border-b border-border bg-background-elevated">
                  <div className="absolute inset-0 bg-tech-grid-sm opacity-20 pointer-events-none" />

                  {project.visual === "ai" ? (
                    <>
                      <div className="absolute w-64 h-64 rounded-full border border-accent/30 shadow-[0_0_80px_-20px_var(--accent-glow)] group-hover:scale-110 transition-transform duration-700" />
                      <div className="absolute w-40 h-40 rounded-full border border-accent/20 group-hover:scale-125 transition-transform duration-1000" />
                    </>
                  ) : (
                    <div className="absolute inset-8 border border-border/80 group-hover:border-accent/50 transition-colors duration-500" />
                  )}

                  <span className="relative z-10 font-display font-extrabold text-6xl sm:text-8xl tracking-tighter transition-transform duration-500 group-hover:scale-105 text-text-primary">
                    {project.monogram}
                  </span>

                  {/* status badge */}
                  {project.statusBadge && (
                    <div className="absolute top-4 left-4 z-10">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded glass-chip text-[9px] font-label font-bold uppercase tracking-widest text-accent">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                        {project.statusBadge}
                      </span>
                    </div>
                  )}

                  <div className="absolute top-4 right-4 z-10">
                    <span className="px-3 py-1 rounded glass-chip text-[10px] font-label font-bold uppercase tracking-wider text-text-primary backdrop-blur-md">
                      {project.categoryLabel}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-8 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex items-center justify-between gap-3 text-[10px] font-label font-bold uppercase tracking-widest text-text-secondary mb-3">
                      <span className="truncate">{project.role}</span>
                      <span className="shrink-0 tabular-nums">{project.year}</span>
                    </div>

                    <h3 className="font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-tight text-text-primary mb-3 group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-text-secondary text-sm leading-relaxed mb-6">
                      {project.description}
                    </p>
                  </div>

                  {/* Footer */}
                  <div className="pt-6 border-t border-border flex items-center justify-between gap-4 flex-wrap">
                    <div className="flex items-center flex-wrap gap-2">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded bg-surface-card border border-border text-[9px] font-label uppercase tracking-wider text-text-secondary"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="text-[9px] font-mono text-text-secondary">
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setActiveModalProject(project)}
                        className="px-4 py-2 rounded bg-surface-card border border-border hover:border-accent text-text-primary hover:text-accent font-label text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors"
                      >
                        <span>Case Study</span>
                        <ArrowUpRight size={13} />
                      </button>

                      <Link
                        href={`/projects/${project.slug}`}
                        className="p-2 rounded bg-surface-card border border-border hover:border-accent text-text-secondary hover:text-accent transition-colors"
                        title="Open dedicated project page"
                        aria-label={`Open the ${project.title} case study page`}
                      >
                        <ExternalLink size={15} />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))
          ) : (
            <div className="col-span-full p-16 rounded glass-panel text-center">
              <strong className="block text-text-primary font-label text-base font-bold uppercase mb-2">
                No published work in this category yet
              </strong>
              <p className="text-text-secondary text-sm">
                Selected work is only listed once the build is verifiable.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Case Study Modal */}
      {activeModalProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeModalProject.title} case study`}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md p-4 sm:p-6 flex items-start sm:items-center justify-center overflow-y-auto"
          onClick={() => setActiveModalProject(null)}
        >
          <div
            className="relative w-full max-w-3xl rounded glass-deep p-6 sm:p-10 my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveModalProject(null)}
              className="absolute top-5 right-5 w-9 h-9 rounded-full glass-chip flex items-center justify-center text-text-secondary hover:text-text-primary hover:border-[var(--glass-border-hover)] transition-colors"
              aria-label="Close dialog"
            >
              <X size={18} />
            </button>

            <span className="font-mono text-xs text-accent uppercase font-bold tracking-widest block mb-2">
              {activeModalProject.categoryLabel} // {activeModalProject.year}
            </span>

            <h2 className="font-display font-extrabold text-3xl sm:text-5xl uppercase tracking-tight text-text-primary mb-6">
              {activeModalProject.title}
            </h2>

            {activeModalProject.statusBadge && (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded glass-chip text-[10px] font-label font-bold uppercase tracking-widest text-accent mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                {activeModalProject.statusBadge}
              </div>
            )}

            {/* tech chips */}
            <div className="flex items-center flex-wrap gap-2 pb-6 mb-6 border-b border-border">
              {activeModalProject.technologies.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded bg-surface-card border border-border text-xs font-label uppercase tracking-wider text-text-primary"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="space-y-6 text-sm text-text-secondary leading-relaxed">
              <div>
                <h4 className="font-label font-bold text-xs uppercase tracking-widest text-text-primary mb-2">
                  Overview
                </h4>
                <p>{activeModalProject.caseStudy.overview}</p>
              </div>

              <div>
                <h4 className="font-label font-bold text-xs uppercase tracking-widest text-text-primary mb-2">
                  Challenge
                </h4>
                <p>{activeModalProject.caseStudy.challenge}</p>
              </div>

              <div>
                <h4 className="font-label font-bold text-xs uppercase tracking-widest text-text-primary mb-2">
                  Solution &amp; Architecture
                </h4>
                <p>{activeModalProject.caseStudy.solution}</p>
              </div>

              {/* Pipeline / flow */}
              {activeModalProject.caseStudy.pipeline && (
                <div className="p-4 rounded bg-surface-card border border-border space-y-2">
                  <span className="text-[10px] font-mono text-accent uppercase tracking-widest font-bold">
                    PROCESSING PIPELINE
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {activeModalProject.caseStudy.pipeline.map((stage, i) => (
                      <div
                        key={stage.step}
                        className="p-3 rounded border border-border bg-background flex gap-3"
                      >
                        <span className="text-accent shrink-0 mt-0.5">
                          {STAGE_ICONS[i % STAGE_ICONS.length]}
                        </span>
                        <div className="min-w-0">
                          <span className="text-[9px] font-mono text-accent block font-bold">
                            STEP {stage.step}
                          </span>
                          <strong className="text-text-primary text-xs font-label uppercase block">
                            {stage.title}
                          </strong>
                          <span className="text-[10px] text-text-secondary block mt-0.5">
                            {stage.engine}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeModalProject.caseStudy.architecture && !activeModalProject.caseStudy.pipeline && (
                <div className="p-4 rounded bg-surface-card border border-border space-y-3">
                  <span className="text-[10px] font-mono text-accent uppercase tracking-widest font-bold">
                    SYSTEM FLOW ARCHITECTURE
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                    {activeModalProject.caseStudy.architecture.nodes.map((n) => (
                      <div key={n.id} className="p-3 rounded border border-border bg-background">
                        <small className="text-[9px] font-mono text-accent block">{n.id}</small>
                        <strong className="text-text-primary block text-xs font-label uppercase">
                          {n.label}
                        </strong>
                        <span className="text-[10px] text-text-secondary">{n.sub}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* metrics */}
              {activeModalProject.metrics && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {activeModalProject.metrics.map((m) => (
                    <div key={m.label} className="p-3 rounded bg-surface-card border border-border">
                      <small className="block text-[9px] font-label uppercase tracking-wider text-text-secondary mb-1">
                        {m.label}
                      </small>
                      <strong className="text-[11px] text-text-primary font-label uppercase leading-tight block">
                        {m.value}
                      </strong>
                    </div>
                  ))}
                </div>
              )}

              <div className="p-4 rounded bg-surface-card border border-border flex flex-col sm:flex-row sm:items-center gap-3 text-xs">
                <span className="flex items-center gap-2">
                  <Sparkles size={14} className="text-accent shrink-0" />
                  <span className="text-text-primary font-bold">Status:</span>
                  <span className="text-text-secondary">{activeModalProject.caseStudy.status}</span>
                </span>

                <div className="flex items-center gap-4 sm:ml-auto">
                  {activeModalProject.githubUrl && (
                    <a
                      href={activeModalProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-text-secondary hover:text-accent font-bold uppercase text-[11px] transition-colors"
                    >
                      <Github size={13} /> Code
                    </a>
                  )}
                  <Link
                    href={`/projects/${activeModalProject.slug}`}
                    className="text-accent font-bold uppercase text-[11px] hover:underline"
                  >
                    Full Case Study ↗
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
