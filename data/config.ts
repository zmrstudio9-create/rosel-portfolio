/**
 * Central identity + link configuration.
 * Every section of the site reads its contact/social/location data from here,
 * so changing a value once updates the navbar, hero, contact and footer together.
 */

export const SITE_URL = "https://rosel-portfolio.vercel.app";

export const ROZEL_CONFIG = {
  name: "PO ROSEL",
  shortName: "ROZEL",
  monogram: "RZ",

  /* --- Role positioning -------------------------------------------- */
  title: "Creative Technologist — Graphic Designer, AI & Web Engineer, Network Administrator",
  roleShort: "Creative Technologist",
  roleLines: [
    "Graphic Designer",
    "AI & Web Engineer",
    "Network Administrator",
  ] as const,
  headline: ["I DESIGN.", "I BUILD.", "I INNOVATE."],
  description:
    "Creative technologist working across four disciplines — visual identity and print production, local AI inference tooling, Next.js and Telegram web ecosystems, and MikroTik / Windows Server infrastructure.",

  /* --- Contact ----------------------------------------------------- */
  email: "rozelpo@gmail.com",

  /* --- Social / code profiles (cleanly configurable) --------------- */
  githubUsername: "zmrstudio9-create",
  githubUrl: "https://github.com/zmrstudio9-create",
  featuredRepositories: ["rosel-portfolio"],
  telegramUrl: "https://t.me/",
  behanceUrl: "",
  dribbbleUrl: "",
  linkedinUrl: "",

  /* --- Geography --------------------------------------------------- */
  location: "Siem Reap, Cambodia",
  locationShort: "Siem Reap · KH",
  timezone: "Asia/Phnom_Penh",
  utcLabel: "GMT+7",
  coordinates: "13.3633° N, 103.8564° E",

  /* --- Status / meta ----------------------------------------------- */
  status: "Available for work",
  ref: "RZ-2026 // v3.0",
  resumeUrl: "",
} as const;

/** Ordered list of the seven numbered sections shown in the navbar. */
export interface SectionLink {
  /** DOM id of the section element */
  id: string;
  /** Two-digit index rendered in both the navbar and the section eyebrow */
  num: string;
  label: string;
}

export const SECTION_LINKS: SectionLink[] = [
  { id: "about", num: "01", label: "About" },
  { id: "expertise", num: "02", label: "Expertise" },
  { id: "projects", num: "03", label: "Projects" },
  { id: "design", num: "04", label: "Design" },
  { id: "networking", num: "05", label: "Networking" },
  { id: "experience", num: "06", label: "Experience" },
  { id: "contact", num: "07", label: "Contact" },
];

/** Helper so a section can never render a number the navbar disagrees with. */
export function sectionNumber(id: string): SectionLink | undefined {
  return SECTION_LINKS.find((link) => link.id === id);
}
