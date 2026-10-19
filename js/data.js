window.ROZEL_CONFIG = {
  githubUsername: "zmrstudio9-create",
  featuredRepositories: ["rosel-portfolio"],
  email: "rozelpo@gmail.com",
  resumeUrl: ""
};

window.ROZEL_PROJECTS = [
  {
    id: "rzeldubber",
    title: "Rzeldubber",
    categories: ["ai"],
    categoryLabel: "AI Engineering",
    description: "An AI-powered dubbing and text-to-speech project involving four provider models.",
    technologies: ["TTS", "API integration", "AI workflow"],
    role: "AI application development",
    year: "In development",
    visual: "ai",
    monogram: "RZ/D",
    githubUrl: "",
    liveUrl: "",
    caseStudy: {
      overview: "Rzeldubber explores a unified dubbing and text-to-speech workflow across four provider models.",
      problem: "Provider names, detailed requirements, and workflow constraints have not yet been supplied. This section is intentionally editable rather than speculative.",
      solution: "The current portfolio presents a high-level path from text input to provider routing and generated audio output. Technical details will be added once verified.",
      status: "Active project — details in progress"
    }
  },
  {
    id: "portfolio-v2",
    title: "ROZEL Portfolio V2",
    categories: ["web", "design"],
    categoryLabel: "Web Development · UI/UX",
    description: "A responsive personal portfolio system connecting creative practice with technical work.",
    technologies: ["HTML", "CSS", "JavaScript"],
    role: "Design and frontend development",
    year: "2026",
    visual: "web",
    monogram: "R/V2",
    githubUrl: "https://github.com/zmrstudio9-create/rosel-portfolio",
    liveUrl: "",
    caseStudy: {
      overview: "A complete redesign of Rozel's existing portfolio into a broader Creative Technologist identity.",
      problem: "The previous site focused primarily on visual direction and included unverified sample claims that could not responsibly represent the portfolio.",
      solution: "The new system uses a factual, data-driven structure, a white-first editorial theme, accessible interactions, and clear placeholders for future verified work.",
      status: "Current build"
    }
  }
];

window.ROZEL_PROJECT_FILTERS = [
  { id: "all", label: "All projects" },
  { id: "design", label: "Graphic design" },
  { id: "branding", label: "Logo & branding" },
  { id: "ai", label: "AI engineering" },
  { id: "web", label: "Web development" },
  { id: "networking", label: "Networking" }
];

window.ROZEL_REPO_FALLBACK = [
  {
    name: "rosel-portfolio",
    description: "Personal portfolio source and ongoing ROZEL Portfolio V2 development.",
    language: "HTML",
    stargazers_count: 0,
    html_url: "https://github.com/zmrstudio9-create/rosel-portfolio"
  }
];
