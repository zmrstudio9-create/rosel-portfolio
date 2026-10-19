"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PROJECTS, PROJECT_FILTERS } from "@/data/projects";
import { Project } from "@/types";
import { ArrowUpRight, Github, ExternalLink, X, Sparkles } from "lucide-react";

export function Projects() {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const filteredProjects = PROJECTS.filter(
    (p) => selectedFilter === "all" || p.categories.includes(selectedFilter)
  );

  return (
    <section id="projects" className="py-16 sm:py-24 lg:py-28 border-t border-border">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-text-secondary font-label text-xs uppercase tracking-widest font-semibold block mb-4">
              03 / Selected Work
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl uppercase tracking-[-0.04em] leading-[1.02] text-text-primary">
              Projects with<br />
              <span className="text-accent">purpose.</span>
            </h2>
          </div>
          <p className="max-w-md text-text-secondary text-base leading-relaxed">
            Verified production builds and active engineering systems. Each project includes technical case study documentation.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex items-center flex-wrap gap-2.5 mb-10" role="group" aria-label="Filter projects">
          {PROJECT_FILTERS.map((filter) => {
            const isActive = selectedFilter === filter.id;
            return (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id)}
                className={`px-4 py-2 rounded-full font-label text-xs font-bold uppercase tracking-wider transition-all ${
                  isActive
                    ? "bg-text-primary text-background shadow-md"
                    : "bg-surface border border-border text-text-secondary hover:text-text-primary hover:border-accent/40"
                }`}
                aria-pressed={isActive}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project) => (
              <article
                key={project.id}
                className="rounded border border-border bg-surface overflow-hidden flex flex-col justify-between transition-all duration-300 hover:border-accent/50 group"
              >
                {/* Visual Cover / Monogram */}
                <div
                  className={`relative min-h-[340px] flex items-center justify-center p-8 overflow-hidden transition-transform duration-500 ${
                    project.visual === "ai"
                      ? "bg-[#0E1012] text-white"
                      : "bg-[#141819] text-text-primary"
                  }`}
                >
                  {/* Subtle Grid Pattern */}
                  <div className="absolute inset-0 bg-tech-grid-sm opacity-20 pointer-events-none" />

                  {/* Geometric backdrop element */}
                  {project.visual === "ai" ? (
                    <div className="absolute w-64 h-64 rounded-full border border-accent/30 shadow-[0_0_80px_rgba(217,255,0,0.15)] group-hover:scale-110 transition-transform duration-700" />
                  ) : (
                    <div className="absolute inset-8 border border-border/80 group-hover:border-accent/50 transition-colors duration-500" />
                  )}

                  <span className="relative z-10 font-display font-extrabold text-7xl sm:text-8xl tracking-tighter transition-transform duration-500 group-hover:scale-105">
                    {project.monogram}
                  </span>

                  <div className="absolute top-4 right-4 z-10">
                    <span className="px-3 py-1 rounded bg-black/60 backdrop-blur-md border border-border text-[10px] font-label font-bold uppercase tracking-wider text-accent">
                      {project.categoryLabel}
                    </span>
                  </div>
                </div>

                {/* Project Body */}
                <div className="p-8 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex items-center justify-between text-[10px] font-label font-bold uppercase tracking-widest text-text-secondary mb-3">
                      <span>{project.role}</span>
                      <span>{project.year}</span>
                    </div>

                    <h3 className="font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-tight text-text-primary mb-3 group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-text-secondary text-sm leading-relaxed mb-6">
                      {project.description}
                    </p>
                  </div>

                  {/* Card Footer */}
                  <div className="pt-6 border-t border-border flex items-center justify-between gap-4">
                    <div className="flex items-center flex-wrap gap-2">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded bg-surface-card border border-border text-[9px] font-label uppercase tracking-wider text-text-secondary"
                        >
                          {tech}
                        </span>
                      ))}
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
                        title="Open Dedicated Project Page"
                      >
                        <ExternalLink size={15} />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))
          ) : (
            <div className="col-span-2 p-16 rounded border border-border bg-surface text-center">
              <strong className="block text-text-primary font-label text-base font-bold uppercase mb-2">
                Ready for verified work
              </strong>
              <p className="text-text-secondary text-sm">
                No confirmed project has been published in this category yet.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Case Study Modal */}
      {activeModalProject && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md p-4 sm:p-6 flex items-center justify-center overflow-y-auto"
          onClick={() => setActiveModalProject(null)}
        >
          <div
            className="relative w-full max-w-3xl rounded border border-border bg-surface p-6 sm:p-10 shadow-editorial my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveModalProject(null)}
              className="absolute top-6 right-6 w-9 h-9 rounded-full border border-border bg-surface-card flex items-center justify-center text-text-secondary hover:text-text-primary hover:border-accent transition-colors"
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

            {/* Meta tags */}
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

            {/* Case study sections */}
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

              {activeModalProject.caseStudy.architecture && (
                <div className="p-4 rounded border border-border bg-[#0B0D0E] space-y-3">
                  <span className="text-[10px] font-mono text-accent uppercase tracking-widest font-bold">
                    SYSTEM FLOW ARCHITECTURE
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {activeModalProject.caseStudy.architecture.nodes.map((n) => (
                      <div key={n.id} className="p-3 rounded border border-border bg-surface">
                        <small className="text-[9px] font-mono text-accent block">{n.id}</small>
                        <strong className="text-text-primary block text-xs">{n.label}</strong>
                        <span className="text-[10px] text-text-secondary">{n.sub}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="p-4 rounded border border-border bg-surface-card flex items-center justify-between text-xs">
                <span className="flex items-center gap-2">
                  <Sparkles size={14} className="text-accent" />
                  <span className="text-text-primary font-bold">Project Status:</span>
                  <span>{activeModalProject.caseStudy.status}</span>
                </span>

                <Link
                  href={`/projects/${activeModalProject.slug}`}
                  className="text-accent font-bold hover:underline"
                >
                  Full Case Study Page ↗
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
