import { DesignItem } from "@/types";

export const DESIGN_CATEGORIES = [
  "All",
  "Logo Design",
  "Brand Identity",
  "Concept Design",
  "Posters",
  "Brochures",
  "UI/UX Design",
] as const;

export const DESIGN_SHOWCASE: DesignItem[] = [
  {
    id: "design-01",
    title: "ROZEL Portfolio V2 Identity",
    category: "Brand Identity",
    description: "Swiss editorial brand mark, typography pairing (Syne & Space Grotesk), high-contrast monochrome design system.",
    year: "2026",
    status: "Active Production",
    accent: "lime",
  },
  {
    id: "design-02",
    title: "Rzeldubber Audio Flow UI",
    category: "UI/UX Design",
    description: "Multi-model voice synthesizer dashboard interface, node-based flow routing, and frequency spectrum monitors.",
    year: "2026",
    status: "Prototype / In Development",
  },
  {
    id: "design-03",
    title: "Editorial Poster Series",
    category: "Posters",
    description: "Typographic exhibition posters exploring grid breaking, brutalist micro-labels, and structural rhythm.",
    year: "2025",
    status: "Verified Personal Work",
  },
  {
    id: "design-04",
    title: "Commercial Identity Explorations",
    category: "Logo Design",
    description: "Minimalist geometric marks, monogram lockups, and dynamic identity guidelines for tech and hospitality ventures.",
    year: "2025",
    status: "Verified Portfolio Work",
  },
  {
    id: "design-05",
    title: "Network Operations Console",
    category: "Concept Design",
    description: "High-density technical dashboard for multi-subnet packet monitoring, router telemetry, and port diagnostics.",
    year: "2025",
    status: "Technical Interface Study",
  },
  {
    id: "design-06",
    title: "Print & Prepress Production System",
    category: "Brochures",
    description: "High-precision print publication layouts, ink density separation, and mechanical prepress documentation.",
    year: "2024",
    status: "Commercial Production Archive",
  },
];
