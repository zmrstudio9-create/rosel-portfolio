import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PROJECTS } from "@/data/projects";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Github,
  Layers,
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
  const stageCount = caseStudy.pipeline?.length ?? caseStudy.architecture?.nodes.length ?? 3;
  const stageCols = stageCount > 3 ? 2 : 3;

  return (
    <div className="relative min-h-screen text-text-primary">
      <Navbar />

      <main className="relative overflow-hidden pt-32 pb-24 sm:pt-36">
        <AmbientGlow tone="cyan" intensity={100} className="h-[600px] w-[600px] right-[-12%] top-[-8%]" />
        <AmbientGlow tone="cobalt" intensity={80} className="h-[420px] w-[420px] bottom-[10%] left-[-10%]" />

        <div className="relative z-10 mx-auto w-full max-w-[1140px] px-5 sm:px-6">
          {/* Back navigation */}
          <Link
            href="/#projects"
            className="liquid-glass-pill mb-10 inline-flex items-center gap-2 px-4 py-2 text-[12.5px] font-medium tracking-tight text-text-secondary transition-colors hover:text-text-primary"
          >
            <ArrowLeft size={14} />
            <span>Back to Selected Work</span>
          </Link>

          {/* Hero header */}
          <header className="liquid-glass-deep liquid-rim rounded-[32px] p-6 pb-10 sm:p-10">
            <div className="mb-5 flex flex-wrap items-center gap-2.5 font-label text-[10px] uppercase tracking-[0.16em]">
              <span className="rounded-full border border-[var(--border)] bg-[var(--glass-chip-bg)] px-3 py-1.5 font-semibold text-accent">
                {project.categoryLabel}
              </span>
              <span className="text-text-secondary">{project.year}</span>
              {project.statusBadge && (
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--glass-chip-bg)] px-3 py-1.5 font-semibold text-text-primary">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  {project.statusBadge}
                </span>
              )}
            </div>

            <h1 className="mb-5 text-[clamp(2rem,5vw,3.6rem)] font-extrabold leading-[1.06] tracking-tight text-text-primary">
              {project.title}
            </h1>

            <p className="max-w-2xl text-[16px] leading-relaxed text-text-secondary sm:text-[18px]">
              {project.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-7">
              <div className="mr-6">
                <small className="block font-label text-[9.5px] uppercase tracking-[0.16em] text-text-secondary">
                  Role
                </small>
                <strong className="text-[13px] font-semibold tracking-tight text-text-primary">
                  {project.role}
                </strong>
              </div>

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass-pill inline-flex h-11 items-center gap-2 px-5 text-[13px] font-semibold tracking-tight text-text-primary"
                >
                  <Github size={15} />
                  <span>GitHub Repository</span>
                  <ArrowUpRight size={13} />
                </a>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tahoe-btn inline-flex h-11 items-center gap-2 px-5 text-[13px] font-semibold tracking-tight"
                >
                  <ExternalLink size={15} />
                  <span>Live Production</span>
                  <ArrowUpRight size={13} />
                </a>
              )}

              {!project.githubUrl && !project.liveUrl && (
                <span className="text-[12.5px] text-text-secondary">
                  Distribution: local desktop build / private client deployment — no public repository.
                </span>
              )}
            </div>
          </header>

          {/* Case study body */}
          <div className="grid grid-cols-1 gap-12 py-14 lg:grid-cols-12">
            {/* Narrative */}
            <div className="min-w-0 space-y-10 lg:col-span-8">
              {[
                { num: "01", title: "Project Overview", body: caseStudy.overview },
                { num: "02", title: "The Challenge", body: caseStudy.challenge },
                { num: "03", title: "Architectural Solution", body: caseStudy.solution },
              ].map((block) => (
                <section key={block.num} className="liquid-glass rounded-[28px] p-6 sm:p-8">
                  <h2 className="mb-3 flex items-center gap-3 text-[22px] font-bold tracking-tight text-text-primary">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[image:var(--accent-gradient)] font-label text-[11px] font-bold text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.45)]">
                      {block.num}
                    </span>
                    {block.title}
                  </h2>
                  <p className="text-[15px] leading-relaxed text-text-secondary">{block.body}</p>

                  {/* Pipeline / node flow lives under 03 */}
                  {block.num === "03" && stageCount > 0 && (
                    <div className="liquid-glass-inset mt-6 space-y-4 rounded-[24px] border border-white/[0.08] p-5">
                      <span className="flex items-center gap-2 font-label text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                        <Cpu size={14} />
                        {caseStudy.pipeline ? "Processing pipeline" : "Node flow diagram"}
                      </span>

                      <div
                        className={`grid grid-cols-1 gap-3 ${
                          stageCols === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"
                        }`}
                      >
                        {caseStudy.pipeline
                          ? caseStudy.pipeline.map((stage) => (
                              <div
                                key={stage.step}
                                className="flex flex-col gap-1 rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4 transition-colors duration-300 hover:border-[var(--glass-border-hover)]"
                              >
                                <span className="font-label text-[10px] font-bold tabular-nums text-accent">
                                  STAGE {stage.step}
                                </span>
                                <strong className="text-[14px] font-semibold tracking-tight text-text-primary">
                                  {stage.title}
                                </strong>
                                <span className="font-label text-[11.5px] text-accent">{stage.engine}</span>
                                <span className="mt-1 text-[12.5px] leading-relaxed text-text-secondary">
                                  {stage.detail}
                                </span>
                                <span className="mt-2 border-t border-white/[0.08] pt-2 font-label text-[9.5px] uppercase tracking-[0.12em] text-text-secondary">
                                  {stage.badge}
                                </span>
                              </div>
                            ))
                          : caseStudy.architecture?.nodes.map((node) => (
                              <div
                                key={node.id}
                                className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4 transition-colors duration-300 hover:border-[var(--glass-border-hover)]"
                              >
                                <span className="block font-label text-[10px] font-bold text-accent">
                                  {node.id}
                                </span>
                                <strong className="mt-1 block text-[14px] font-semibold tracking-tight text-text-primary">
                                  {node.label}
                                </strong>
                                <span className="mt-1 block text-[12.5px] text-text-secondary">{node.sub}</span>
                              </div>
                            ))}
                      </div>

                      {caseStudy.architecture?.providers && (
                        <div className="flex flex-wrap items-center gap-2 border-t border-white/[0.08] pt-4">
                          <span className="font-label text-[9.5px] uppercase tracking-[0.14em] text-text-secondary">
                            Providers / properties:
                          </span>
                          {caseStudy.architecture.providers.map((provider) => (
                            <span
                              key={provider}
                              className="liquid-glass-pill px-3 py-1 font-label text-[10px] uppercase tracking-[0.1em] text-text-primary"
                            >
                              {provider}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </section>
              ))}

              {/* Capabilities */}
              {caseStudy.capabilities && caseStudy.capabilities.length > 0 && (
                <section className="liquid-glass rounded-[28px] p-6 sm:p-8">
                  <h2 className="mb-4 flex items-center gap-3 text-[22px] font-bold tracking-tight text-text-primary">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[image:var(--accent-gradient)] font-label text-[11px] font-bold text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.45)]">
                      04
                    </span>
                    Implemented capabilities
                  </h2>
                  <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {caseStudy.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="liquid-glass-inset flex items-start gap-2.5 rounded-2xl border border-white/[0.08] p-4"
                      >
                        <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-accent" />
                        <span className="text-[13.5px] leading-relaxed text-text-secondary">{cap}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/#projects"
                  className="liquid-glass-pill inline-flex h-12 items-center gap-2 px-5 text-[13px] font-semibold tracking-tight text-text-primary"
                >
                  <ArrowLeft size={15} />
                  <span>More Projects</span>
                </Link>
                <Link
                  href="/#contact"
                  className="tahoe-btn inline-flex h-12 items-center gap-2 px-5 text-[13px] font-semibold tracking-tight"
                >
                  <span>Start a Similar Build</span>
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="min-w-0 space-y-5 lg:col-span-4">
              <div className="liquid-glass space-y-6 rounded-[28px] p-6">
                <div>
                  <h3 className="mb-3 flex items-center gap-2 font-label text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                    <Layers size={13} /> Technical stack
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[var(--border)] bg-[var(--glass-chip-bg)] px-3 py-1 font-label text-[10.5px] uppercase tracking-[0.1em] text-text-primary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {project.metrics && project.metrics.length > 0 && (
                  <div className="space-y-2.5 border-t border-[var(--border)] pt-5">
                    <h3 className="mb-1 font-label text-[10px] font-semibold uppercase tracking-[0.16em] text-text-secondary">
                      Key parameters
                    </h3>
                    <dl className="space-y-2.5">
                      {project.metrics.map((metric) => (
                        <div key={metric.label} className="flex items-start justify-between gap-3">
                          <dt className="font-label text-[10.5px] uppercase tracking-[0.1em] text-text-secondary">
                            {metric.label}
                          </dt>
                          <dd className="text-right text-[12px] font-semibold tracking-tight text-text-primary">
                            {metric.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}

                <div className="border-t border-white/[0.08] pt-5">
                  <h3 className="mb-2 font-label text-[10px] font-semibold uppercase tracking-[0.16em] text-text-secondary">
                    Deployment status
                  </h3>
                  <div className="flex items-start gap-2.5 text-[13px] leading-relaxed text-text-secondary">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.7)]" />
                    <span>{caseStudy.status}</span>
                  </div>
                </div>
              </div>

              {/* Related */}
              {otherProjects.length > 0 && (
                <div className="liquid-glass rounded-[28px] p-6">
                  <h3 className="mb-4 font-label text-[10px] font-semibold uppercase tracking-[0.16em] text-text-secondary">
                    Related projects
                  </h3>
                  <div className="space-y-3">
                    {otherProjects.map((other) => (
                      <Link
                        key={other.id}
                        href={`/projects/${other.slug}`}
                        className="liquid-glass-inset group block rounded-2xl border border-white/[0.08] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--glass-border-hover)]"
                      >
                        <span className="block font-label text-[9.5px] uppercase tracking-[0.14em] text-accent">
                          {other.categoryLabel}
                        </span>
                        <strong className="mt-1 block text-[14px] font-semibold tracking-tight text-text-primary transition-colors group-hover:text-accent">
                          {other.title}
                        </strong>
                        <span className="mt-1 line-clamp-2 block text-[12px] leading-snug text-text-secondary">
                          {other.description}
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
    </div>
  );
}
