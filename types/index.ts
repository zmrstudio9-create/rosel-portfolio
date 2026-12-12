export interface Project {
  id: string;
  slug: string;
  title: string;
  categories: string[];
  categoryLabel: string;
  description: string;
  technologies: string[];
  role: string;
  year: string;
  coverImage?: string;
  gallery?: string[];
  visual: "ai" | "web" | "design" | "network";
  monogram: string;
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
  /** Short uppercase badge shown on cards, e.g. "ACTIVE PRODUCTION BUILD" */
  statusBadge?: string;
  /** Quantified outcomes shown in the case-study sidebar */
  metrics?: { label: string; value: string }[];
  caseStudy: {
    overview: string;
    challenge: string;
    solution: string;
    status: string;
    architecture?: {
      nodes: { id: string; label: string; sub: string }[];
      providers?: string[];
    };
    /** Deeper pipeline stages used by the interactive architecture diagram */
    pipeline?: PipelineStage[];
    capabilities?: string[];
  };
}

export interface PipelineStage {
  /** Display step number, e.g. "01" */
  step: string;
  title: string;
  /** Engine / technology powering the stage */
  engine: string;
  detail: string;
  /** Small technical chip rendered on the right rail, e.g. "ONNX · CUDA" */
  badge: string;
}

export interface CareerMilestone {
  period: string;
  title: string;
  company: string;
  description: string;
}

export interface ExpertiseArea {
  id: string;
  index: string;
  symbol: string;
  title: string;
  description: string;
  skills: string[];
  highlight?: boolean;
}

export type DesignCategory =
  | "Logo Design"
  | "Brand Identity"
  | "Concept Design"
  | "Posters"
  | "Brochures"
  | "UI/UX Design";

export interface DesignItem {
  id: string;
  title: string;
  category: DesignCategory;
  description: string;
  year: string;
  status: string;
  accent?: string;
  /** Two-letter typographic mark used by the SVG fallback preview */
  monogram: string;
  /** Optional thumbnail under /public/images/design — falls back to SVG when missing */
  image?: string;
  /** Seed for the generated geometric fallback composition */
  variant: "grid" | "arc" | "wave" | "stack" | "node" | "print";
  tools: string[];
  deliverables: string[];
  format?: string;
}

export interface GitHubRepo {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  fork?: boolean;
  updated_at?: string;
}
