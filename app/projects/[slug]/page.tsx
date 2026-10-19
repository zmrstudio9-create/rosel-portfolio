import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { PROJECTS } from "@/data/projects";
import { ArrowLeft, ArrowUpRight, Github, ExternalLink, Sparkles, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} — Case Study | ROZEL`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  const otherProjects = PROJECTS.filter((p) => p.slug !== slug);

  return (
    <>
      <Navbar />

      <main className="min-h-screen pt-32 pb-24 bg-background">
        <div className="max-w-[1140px] mx-auto px-6">
          {/* Back Navigation */}
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs font-label font-bold uppercase tracking-widest text-text-secondary hover:text-accent mb-8 transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to Selected Work</span>
          </Link>

          {/* Project Hero Header */}
          <div className="pb-12 border-b border-border">
            <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-accent mb-4">
              <span>{project.categoryLabel}</span>
              <span>/</span>
              <span>{project.year}</span>
            </div>

            <h1 className="font-display font-extrabold text-4xl sm:text-7xl uppercase tracking-tight text-text-primary mb-6">
              {project.title}
            </h1>

            <p className="text-text-secondary text-lg sm:text-xl max-w-2xl leading-relaxed">
              {project.description}
            </p>

            {/* Links and Role bar */}
            <div className="flex items-center flex-wrap gap-4 mt-8 pt-8 border-t border-border/60">
              <div className="mr-8">
                <small className="block text-[9px] font-mono text-text-secondary uppercase mb-0.5">ROLE</small>
                <strong className="text-xs font-label text-text-primary font-bold uppercase">{project.role}</strong>
              </div>

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 px-4 rounded bg-surface border border-border text-xs font-label font-bold uppercase tracking-wider flex items-center gap-2 text-text-primary hover:border-accent hover:text-accent transition-colors"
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
                  className="h-10 px-4 rounded bg-accent text-black text-xs font-label font-bold uppercase tracking-wider flex items-center gap-2 shadow-md hover:bg-[#c4e800] transition-colors"
                >
                  <ExternalLink size={14} />
                  <span>Live Production</span>
                  <ArrowUpRight size={13} />
                </a>
              )}
            </div>
          </div>

          {/* Main Case Study Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 py-16">
            {/* Left Column: Narrative (8 cols) */}
            <div className="lg:col-span-8 space-y-12">
              <section>
                <h2 className="font-display font-bold text-2xl uppercase tracking-tight text-text-primary mb-4 flex items-center gap-2">
                  <span className="text-accent text-base">01 //</span>
                  <span>Project Overview</span>
                </h2>
                <p className="text-text-secondary text-base leading-relaxed">
                  {project.caseStudy.overview}
                </p>
              </section>

              <section>
                <h2 className="font-display font-bold text-2xl uppercase tracking-tight text-text-primary mb-4 flex items-center gap-2">
                  <span className="text-accent text-base">02 //</span>
                  <span>The Challenge</span>
                </h2>
                <p className="text-text-secondary text-base leading-relaxed">
                  {project.caseStudy.challenge}
                </p>
              </section>

              <section>
                <h2 className="font-display font-bold text-2xl uppercase tracking-tight text-text-primary mb-4 flex items-center gap-2">
                  <span className="text-accent text-base">03 //</span>
                  <span>Architectural Solution</span>
                </h2>
                <p className="text-text-secondary text-base leading-relaxed mb-6">
                  {project.caseStudy.solution}
                </p>

                {project.caseStudy.architecture && (
                  <div className="p-6 rounded border border-border bg-surface space-y-4">
                    <span className="text-[10px] font-mono text-accent uppercase font-bold tracking-widest block">
                      NODE FLOW DIAGRAM
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {project.caseStudy.architecture.nodes.map((node) => (
                        <div key={node.id} className="p-4 rounded border border-border bg-[#0B0D0E]">
                          <span className="text-[10px] font-mono text-accent block font-bold mb-1">{node.id}</span>
                          <strong className="text-sm font-label uppercase text-text-primary block">{node.label}</strong>
                          <span className="text-xs text-text-secondary mt-1 block">{node.sub}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            </div>

            {/* Right Column: Tech Specs (4 cols) */}
            <div className="lg:col-span-4 space-y-8">
              <div className="p-6 rounded border border-border bg-surface space-y-6">
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-widest text-accent font-bold mb-3">
                    TECHNICAL STACK
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded bg-[#0B0D0E] border border-border text-xs font-label uppercase tracking-wider text-text-primary"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-border">
                  <h3 className="font-mono text-xs uppercase tracking-widest text-text-secondary font-bold mb-1">
                    DEPLOYMENT STATUS
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-text-primary font-bold">
                    <Sparkles size={14} className="text-accent" />
                    <span>{project.caseStudy.status}</span>
                  </div>
                </div>
              </div>

              {/* Related Projects */}
              {otherProjects.length > 0 && (
                <div className="p-6 rounded border border-border bg-surface">
                  <h3 className="font-mono text-xs uppercase tracking-widest text-text-secondary font-bold mb-4">
                    RELATED PROJECTS
                  </h3>
                  <div className="space-y-3">
                    {otherProjects.map((p) => (
                      <Link
                        key={p.id}
                        href={`/projects/${p.slug}`}
                        className="block p-3 rounded border border-border bg-[#0B0D0E] hover:border-accent transition-colors group"
                      >
                        <span className="text-[9px] font-mono text-accent uppercase block">{p.categoryLabel}</span>
                        <strong className="text-sm font-display uppercase text-text-primary group-hover:text-accent transition-colors block">
                          {p.title}
                        </strong>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
