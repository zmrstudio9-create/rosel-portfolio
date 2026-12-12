import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { PROJECTS } from "@/data/projects";
import {
  ArrowLeft,
  ArrowUpRight,
  Github,
  ExternalLink,
  Sparkles,
  CheckCircle2,
  Cpu,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AmbientGlow } from "@/components/ui/AmbientGlow";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found | ROZEL" };

  return {
    title: `${project.title} — Case Study | ROZEL`,
    description: project.description,
    openGraph: {
      title: `${project.title} — Case Study`,
      description: project.description,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  const otherProjects = PROJECTS.filter((p) => p.slug !== slug);
  const { caseStudy } = project;
  const stages = caseStudy.pipeline ?? caseStudy.architecture?.nodes;
  const stageCols =
    (caseStudy.pipeline?.length ?? caseStudy.architecture?.nodes.length ?? 3) > 3 ? 2 : 3;

  return (
    <>
      <Navbar />

      <main className="min-h-screen pt-32 pb-24 bg-background relative overflow-hidden">
        <AmbientGlow tone="lime" intensity={100} className="w-[600px] h-[600px] -top-20 right-[-12%]" />
        <div className="absolute inset-0 bg-tech-grid opacity-[0.06] pointer-events-none" />

        <div className="relative z-10 max-w-[1140px] mx-auto px-5 sm:px-6">
          {/* Back navigation */}
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs font-label font-bold uppercase tracking-widest text-text-secondary hover:text-accent mb-8 transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to Selected Work</span>
          </Link>

          {/* Hero header */}
          <div className="pb-12 border-b border-border">
            <div className="flex items-center gap-3 flex-wrap text-xs font-mono uppercase tracking-widest text-accent mb-4">
              <span>{project.categoryLabel}</span>
              <span className="text-border">/</span>
              <span>{project.year}</span>
              {project.statusBadge && (
                <>
                  <span className="text-border">/</span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded glass-chip text-[10px] font-label font-bold uppercase text-accent">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                    {project.statusBadge}
                  </span>
                </>
              )}
            </div>

            <h1 className="font-display font-extrabold text-4xl sm:text-7xl uppercase tracking-tight text-text-primary mb-6">
              {project.title}
            </h1>

            <p className="text-text-secondary text-lg sm:text-xl max-w-2xl leading-relaxed">
              {project.description}
            </p>

            {/* links / role bar */}
            <div className="flex items-center flex-wrap gap-4 mt-8 pt-8 border-t border-border/60">
              <div className="mr-8">
                <small className="block text-[9px] font-mono text-text-secondary uppercase mb-0.5">
                  ROLE
                </small>
                <strong className="text-xs font-label text-text-primary font-bold uppercase">
                  {project.role}
                </strong>
              </div>

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 px-4 rounded glass-panel glass-panel-hover text-xs font-label font-bold uppercase tracking-wider flex items-center gap-2 text-text-primary"
                >
                  <Github size={14} />
                  <span>GitHub Repository</span>
                  <ArrowUpRight size={13} />
                </a>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 px-4 rounded bg-accent text-black text-xs font-label font-bold uppercase tracking-wider flex items-center gap-2 shadow-md hover:bg-accent-hover transition-colors"
                >
                  <ExternalLink size={14} />
                  <span>Live Production</span>
                  <ArrowUpRight size={13} />
                </a>
              )}

              {!project.githubUrl && !project.liveUrl && (
                <span className="text-[10px] font-label uppercase tracking-wider text-text-secondary">
                  Distribution: local desktop build / private client deployment — no public repository
                </span>
              )}
            </div>
          </div>

          {/* Case study body */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 py-16">
            {/* Narrative */}
            <div className="lg:col-span-8 space-y-12 min-w-0">
              <section>
                <h2 className="font-display font-bold text-2xl uppercase tracking-tight text-text-primary mb-4 flex items-center gap-2">
                  <span className="text-accent text-base">01 //</span>
                  <span>Project Overview</span>
                </h2>
                <p className="text-text-secondary text-base leading-relaxed">{caseStudy.overview}</p>
              </section>

              <section>
                <h2 className="font-display font-bold text-2xl uppercase tracking-tight text-text-primary mb-4 flex items-center gap-2">
                  <span className="text-accent text-base">02 //</span>
                  <span>The Challenge</span>
                </h2>
                <p className="text-text-secondary text-base leading-relaxed">{caseStudy.challenge}</p>
              </section>

              <section>
                <h2 className="font-display font-bold text-2xl uppercase tracking-tight text-text-primary mb-4 flex items-center gap-2">
                  <span className="text-accent text-base">03 //</span>
                  <span>Architectural Solution</span>
                </h2>
                <p className="text-text-secondary text-base leading-relaxed mb-6">{caseStudy.solution}</p>

                {/* Pipeline / node flow */}
                {stages && stages.length > 0 && (
                  <div className="p-6 rounded glass-panel space-y-4">
                    <span className="text-[10px] font-mono text-accent uppercase font-bold tracking-widest flex items-center gap-2">
                      <Cpu size={13} />
                      {caseStudy.pipeline ? "PROCESSING PIPELINE" : "NODE FLOW DIAGRAM"}
                    </span>

                    <div
                      className={`grid grid-cols-1 ${
                        stageCols === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"
                      } gap-3`}
                    >
                      {caseStudy.pipeline
                        ? caseStudy.pipeline.map((stage) => (
                            <div
                              key={stage.step}
                              className="p-4 rounded border border-border bg-background flex flex-col gap-1 transition-colors hover:border-[var(--glass-border-hover)]"
                            >
                              <span className="text-[10px] font-mono text-accent block font-bold">
                                STEP {stage.step}
                              </span>
                              <strong className="text-sm font-label uppercase text-text-primary">
                                {stage.title}
                              </strong>
                              <span className="text-[11px] text-accent-safe font-label font-bold">
                                {stage.engine}
                              </span>
                              <span className="text-xs text-text-secondary mt-1 leading-relaxed">
                                {stage.detail}
                              </span>
                              <span className="mt-2 text-[9px] font-mono uppercase tracking-wider text-text-secondary border-t border-border pt-2">
                                {stage.badge}
                              </span>
                            </div>
                          ))
                        : caseStudy.architecture?.nodes.map((node) => (
                            <div
                              key={node.id}
                              className="p-4 rounded border border-border bg-background transition-colors hover:border-[var(--glass-border-hover)]"
                            >
                              <span className="text-[10px] font-mono text-accent block font-bold mb-1">
                                {node.id}
                              </span>
                              <strong className="text-sm font-label uppercase text-text-primary block">
                                {node.label}
                              </strong>
                              <span className="text-xs text-text-secondary mt-1 block">{node.sub}</span>
                            </div>
                          ))}
                    </div>

                    {caseStudy.architecture?.providers && (
                      <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-border">
                        <span className="text-[9px] font-mono uppercase tracking-widest text-text-secondary">
                          Providers / properties:
                        </span>
                        {caseStudy.architecture.providers.map((p) => (
                          <span
                            key={p}
                            className="px-2.5 py-1 rounded glass-chip text-[10px] font-label uppercase tracking-wider text-text-primary"
                          >
                            {p}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </section>

              {/* Capabilities */}
              {caseStudy.capabilities && caseStudy.capabilities.length > 0 && (
                <section>
                  <h2 className="font-display font-bold text-2xl uppercase tracking-tight text-text-primary mb-4 flex items-center gap-2">
                    <span className="text-accent text-base">04 //</span>
                    <span>Implemented Capabilities</span>
                  </h2>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {caseStudy.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2.5 p-4 rounded glass-chip">
                        <CheckCircle2 size={15} className="text-accent shrink-0 mt-0.5" />
                        <span className="text-sm text-text-secondary leading-relaxed">{cap}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/#projects"
                  className="h-11 px-5 rounded bg-accent text-black font-label text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 hover:bg-accent-hover transition-colors"
                >
                  <ArrowLeft size={14} />
                  <span>More Projects</span>
                </Link>
                <Link
                  href="/#contact"
                  className="h-11 px-5 rounded glass-panel glass-panel-hover text-text-primary font-label text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
                >
                  <span>Start a Similar Build</span>
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-6 min-w-0">
              <div className="p-6 rounded glass-panel space-y-6">
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-widest text-accent font-bold mb-3">
                    TECHNICAL STACK
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded bg-background border border-border text-xs font-label uppercase tracking-wider text-text-primary"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {project.metrics && project.metrics.length > 0 && (
                  <div className="pt-4 border-t border-border">
                    <h3 className="font-mono text-xs uppercase tracking-widest text-text-secondary font-bold mb-3">
                      KEY PARAMETERS
                    </h3>
                    <dl className="space-y-2.5">
                      {project.metrics.map((m) => (
                        <div key={m.label} className="flex items-start justify-between gap-3">
                          <dt className="text-[10px] font-label uppercase tracking-wider text-text-secondary">
                            {m.label}
                          </dt>
                          <dd className="text-[11px] font-label uppercase text-text-primary font-bold text-right">
                            {m.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}

                <div className="pt-4 border-t border-border">
                  <h3 className="font-mono text-xs uppercase tracking-widest text-text-secondary font-bold mb-2">
                    DEPLOYMENT STATUS
                  </h3>
                  <div className="flex items-start gap-2 text-xs text-text-primary">
                    <Sparkles size={14} className="text-accent shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{caseStudy.status}</span>
                  </div>
                </div>
              </div>

              {/* Related */}
              {otherProjects.length > 0 && (
                <div className="p-6 rounded glass-panel">
                  <h3 className="font-mono text-xs uppercase tracking-widest text-text-secondary font-bold mb-4">
                    RELATED PROJECTS
                  </h3>
                  <div className="space-y-3">
                    {otherProjects.map((p) => (
                      <Link
                        key={p.id}
                        href={`/projects/${p.slug}`}
                        className="block p-3.5 rounded border border-border bg-background hover:border-[var(--glass-border-hover)] transition-colors group"
                      >
                        <span className="text-[9px] font-mono text-accent uppercase block">
                          {p.categoryLabel}
                        </span>
                        <strong className="text-sm font-display uppercase text-text-primary group-hover:text-accent transition-colors block">
                          {p.title}
                        </strong>
                        <span className="text-[10px] text-text-secondary mt-1 block leading-snug line-clamp-2">
                          {p.description}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
