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
  caseStudy: {
    overview: string;
    challenge: string;
    solution: string;
    status: string;
    architecture?: {
      nodes: { id: string; label: string; sub: string }[];
      providers?: string[];
    };
  };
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

export interface DesignItem {
  id: string;
  title: string;
  category: "Logo Design" | "Brand Identity" | "Concept Design" | "Posters" | "Brochures" | "UI/UX Design";
  description: string;
  year: string;
  status: string;
  accent?: string;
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
