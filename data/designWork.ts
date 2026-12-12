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

/**
 * Creative design archive.
 * `image` is optional: drop a file into public/images/design/<name> and point to it.
 * When the file is absent (or fails to load) DesignPreview renders the generated
 * geometric/typographic SVG fallback built from `monogram` + `variant`.
 */
export const DESIGN_SHOWCASE: DesignItem[] = [
  {
    id: "design-01",
    title: "ROZEL Identity System",
    category: "Brand Identity",
    monogram: "RZ",
    variant: "grid",
    description:
      "Complete visual identity for the ROZEL practice: Swiss editorial grid, monochrome palette with a single acid-lime signal colour, and a Syne / Space Grotesk / IBM Plex Mono type pairing.",
    year: "2026",
    status: "Active Production",
    accent: "lime",
    format: "AI · PDF · PNG · SVG",
    tools: ["Illustrator", "Photoshop", "Figma"],
    deliverables: [
      "Primary and stacked logo lockups",
      "Typography scale and pairing specimen",
      "Colour tokens for dark and light themes",
      "Usage rules and clear-space diagrams",
    ],
  },
  {
    id: "design-02",
    title: "Khmer Kbach Monogram Series",
    category: "Logo Design",
    monogram: "KB",
    variant: "arc",
    description:
      "Monogram explorations that fold traditional Khmer Kbach ornamental geometry into Latin letterforms — circular knot construction built on a strict radial grid.",
    year: "2025",
    status: "Commercial Production",
    format: "AI · EPS · PNG",
    tools: ["Illustrator", "Photoshop"],
    deliverables: [
      "Radial-grid monogram construction",
      "Seal, stamp and favicon variants",
      "Vector line-weight normalisation",
      "Foil and emboss separation files",
    ],
  },
  {
    id: "design-03",
    title: "RzelDubber Pro Studio UI",
    category: "UI/UX Design",
    monogram: "RD",
    variant: "node",
    description:
      "Interface system for the desktop dubbing studio: multi-track timeline, stem isolation meters, speaker-cluster routing chips and a dark high-contrast monitoring surface.",
    year: "2026",
    status: "Prototype / In Development",
    format: "Figma · PNG · SVG",
    tools: ["Figma", "Photoshop", "After Effects"],
    deliverables: [
      "Dark glassmorphism component library",
      "Multi-track timeline and waveform specs",
      "Speaker-cluster assignment states",
      "Micro-interaction motion studies",
    ],
  },
  {
    id: "design-04",
    title: "Editorial Poster Series",
    category: "Posters",
    monogram: "ED",
    variant: "stack",
    description:
      "Typographic exhibition posters exploring grid-breaking hierarchy, brutalist micro-labels and structural rhythm at large format.",
    year: "2025",
    status: "Awarded Personal Work",
    format: "AI · PDF/X-1a · 300 DPI",
    tools: ["Illustrator", "Photoshop", "InDesign"],
    deliverables: [
      "A1 and A2 press-ready layouts",
      "CMYK separation with ink-density control",
      "Bleed, trim and dieline packaging",
      "Soft-proof PDF proofs for the press",
    ],
  },
  {
    id: "design-05",
    title: "Corporate Brochure & Prepress",
    category: "Brochures",
    monogram:
      "BC",
    variant: "print",
    description:
      "Multi-page corporate brochure systems: flip-book spreads, imposition planning and mechanical prepress documentation handed directly to the press.",
    year: "2025",
    status: "Commercial Production",
    format: "INDD · AI · PDF/X-4",
    tools: ["InDesign", "Illustrator", "Photoshop", "Lightroom"],
    deliverables: [
      "8/12/16-page spread architecture",
      "Imposition and folding diagrams",
      "Preflight and trap verification report",
      "Print-supervisor colour approval proof",
    ],
  },
  {
    id: "design-06",
    title: "Network Operations Console",
    category: "Concept Design",
    monogram: "NO",
    variant: "node",
    description:
      "High-density technical dashboard concept for multi-subnet telemetry: MikroTik interface status, queue pressure, VLAN topology and alert triage in one surface.",
    year: "2025",
    status: "Technical Interface Study",
    format: "Figma · SVG · PNG",
    tools: ["Figma", "Illustrator", "After Effects"],
    deliverables: [
      "Dense data-table and sparkline system",
      "Topology and VLAN visual language",
      "Alert severity colour semantics",
      "Animated telemetry demo reel",
    ],
  },
  {
    id: "design-07",
    title: "Motion Graphics & Localized Idents",
    category: "Concept Design",
    monogram: "MG",
    variant: "wave",
    description:
      "Broadcast idents, animated logo builds and Khmer/English title localisation for commercial and event video deliverables.",
    year: "2025",
    status: "Verified Commercial Work",
    format: "MP4 · MOV · ProRes",
    tools: ["After Effects", "Photoshop", "Illustrator", "Premiere Pro"],
    deliverables: [
      "Animated logo build with alpha channels",
      "Bilingual lower-third and caption kits",
      "Sound-synced keyframe timing sheets",
      "Social 1:1 / 9:16 reframe masters",
    ],
  },
  {
    id: "design-08",
    title: "Hospitality Brand collateral",
    category: "Brand Identity",
    monogram:
      "HP",
    variant: "grid",
    description:
      "Full collateral set for a resort and casino operation — signage, menu systems, staff documentation templates and large-format environmental graphics.",
    year: "2025",
    status: "Commercial Production",
    format: "AI · PDF · TIFF",
    tools: ["Illustrator", "Photoshop", "InDesign", "Lightroom"],
    deliverables: [
      "Wayfinding and signage schedules",
      "Menu and beverage-list template kit",
      "Large-format printing specs and materials",
      "Brand-consistent internal document suite",
    ],
  },
];
