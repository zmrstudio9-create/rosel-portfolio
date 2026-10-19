import { Project } from "@/types";

export const PROJECTS: Project[] = [
  {
    id: "rzeldubber",
    slug: "rzeldubber",
    title: "Rzeldubber",
    categories: ["ai"],
    categoryLabel: "AI Engineering",
    description: "An AI-powered dubbing and text-to-speech project engineered around four provider models with intelligent speech synthesis routing.",
    technologies: ["TTS Architecture", "API Integration", "AI Workflow", "Audio Pipelines"],
    role: "AI Application Development & System Architecture",
    year: "In Active Development",
    visual: "ai",
    monogram: "RZ/D",
    githubUrl: "",
    liveUrl: "",
    featured: true,
    caseStudy: {
      overview: "Rzeldubber is an experimental, unified dubbing and text-to-speech pipeline bridging multiple provider models under a cohesive orchestration layer.",
      challenge: "Managing disparate voice providers with varying API schemas, audio sampling formats, and latency characteristics required a decoupled router architecture.",
      solution: "Engineered a tri-stage flow: structured text input parsing, automated provider routing across four speech synthesis models, and normalized audio stream assembly.",
      status: "Active project — architecture designed, provider routing undergoing optimization.",
      architecture: {
        nodes: [
          { id: "01", label: "Text Input", sub: "Source script & phonetic tokenization" },
          { id: "02", label: "Provider Router", sub: "Dynamic latency & voice model selector" },
          { id: "03", label: "Audio Output", sub: "Normalized high-fidelity speech synthesis" }
        ],
        providers: ["Model Engine 01", "Model Engine 02", "Model Engine 03", "Model Engine 04"]
      }
    }
  },
  {
    id: "portfolio-v2",
    slug: "portfolio-v2",
    title: "ROZEL Portfolio V2",
    categories: ["web", "design"],
    categoryLabel: "Web Development · UI/UX",
    description: "A production-grade Next.js, React, and TypeScript personal portfolio connecting high-contrast Swiss editorial design with technical systems.",
    technologies: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Framer Motion"],
    role: "Design, Frontend Architecture & Implementation",
    year: "2026",
    visual: "web",
    monogram: "R/V2",
    githubUrl: "https://github.com/zmrstudio9-create/rosel-portfolio",
    liveUrl: "https://rosel-portfolio.vercel.app",
    featured: true,
    caseStudy: {
      overview: "A complete rebuild of the personal web portfolio into a high-performance Creative Technologist showcase built on Next.js App Router.",
      challenge: "Balancing dark aesthetic visual drama with strict web performance, WCAG contrast accessibility, and modular TypeScript scalability.",
      solution: "Implemented an asymmetric Swiss editorial layout, server-rendered components with targeted client interactivity, custom Tailwind tokens, and dynamic project routing.",
      status: "Production build deployed with zero unverified claims."
    }
  }
];

export const PROJECT_FILTERS = [
  { id: "all", label: "All Projects" },
  { id: "ai", label: "AI Engineering" },
  { id: "web", label: "Web Development" },
  { id: "design", label: "Creative Design" },
  { id: "networking", label: "Networking" },
];
