import { ExpertiseArea } from "@/types";

export const EXPERTISE_AREAS: ExpertiseArea[] = [
  {
    id: "creative-design",
    index: "01",
    symbol: "✦",
    title: "Creative Design",
    description: "Visual identity systems, typography, and brand communication that make ideas unmistakable and memorable.",
    skills: ["Graphic & Logo Design", "Brand Identity Systems", "Marketing Posters & Print", "UI/UX & Creative Direction"],
    highlight: true,
  },
  {
    id: "ai-engineering",
    index: "02",
    symbol: "AI",
    title: "AI Engineering",
    description: "Applied artificial intelligence workflows, speech synthesis pipelines, and automated multi-model routing.",
    skills: ["AI-Powered Applications", "TTS & Voice Synthesis", "Provider API Integration", "Workflow Automation"],
  },
  {
    id: "web-development",
    index: "03",
    symbol: "</>",
    title: "Web Development",
    description: "Modern, responsive, high-performance web applications built with clean architecture and strict accessibility.",
    skills: ["Next.js & React", "TypeScript & Tailwind CSS", "Component Architecture", "Vercel & Git Workflows"],
  },
  {
    id: "networking-it",
    index: "04",
    symbol: "⌘",
    title: "Networking & IT",
    description: "Practical infrastructure support, network topology design, hardware configuration, and systematic troubleshooting.",
    skills: ["LAN / WAN Topologies", "Router & Switch Configuration", "Network Diagnostics", "IT Support Operations"],
  },
];
