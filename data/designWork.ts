import { DesignItem } from "@/types";

/** Filter pills for section 04 — every label here must be a DesignCategory. */
export const DESIGN_CATEGORIES = [
  "All",
  "Brand Identity",
  "UI/UX",
  "Posters",
  "Print & Brochures",
] as const;

/**
 * Creative design archive.
 *
 * `image` points at /public/images/design/<file>. Drop the artwork in and the
 * real thumbnail renders; while the file is missing (or fails to load),
 * DesignPreview paints a generated liquid-glass abstract proof from
 * `monogram` + `variant` instead.
 */
export const DESIGN_SHOWCASE: DesignItem[] = [
  {
    id: "design-01",
    title: "ROZEL Identity System",
    category: "Brand Identity",
    monogram: "RZ",
    variant: "grid",
    image: "/images/design/rozel-identity.png",
    description:
      "Complete visual identity for the ROZEL practice: a concentric grid, Tahoe blue-cyan gradient signal colour, and a Plus Jakarta Sans / JetBrains Mono type pairing built for both light frost and midnight glass.",
    year: "2026",
    status: "Active Production",
    accent: "cyan",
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
    category: "Brand Identity",
    monogram: "KB",
    variant: "arc",
    image: "/images/design/kbach-monograms.png",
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
    category: "UI/UX",
    monogram: "RD",
    variant: "node",
    image: "/images/design/rzeldubber-ui.png",
    description:
      "Interface system for the desktop dubbing studio: multi-track timeline, stem isolation meters, speaker-cluster routing chips and a dark high-contrast monitoring surface.",
    year: "2026",
    status: "Prototype / In Development",
    format: "Figma · PNG · SVG",
    tools: ["Figma", "Photoshop", "After Effects"],
    deliverables: [
      "Liquid glass component library",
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
    image: "/images/design/editorial-posters.png",
    description:
      "Typographic exhibition posters exploring concentric hierarchy, structural rhythm and large-format contrast between display type and negative space.",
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
    category: "Print & Brochures",
    monogram: "BC",
    variant: "print",
    image: "/images/design/brochure-prepress.png",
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
    category: "UI/UX",
    monogram: "NO",
    variant: "node",
    image: "/images/design/netops-console.png",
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
    title: "Broadcast Idents & Motion Graphics",
    category: "Brand Identity",
    monogram: "MG",
    variant: "wave",
    image: "/images/design/broadcast-idents.png",
    description:
      "Animated logo builds, broadcast idents and Khmer/English title localisation for commercial and event video deliverables.",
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
    title: "Hospitality Brand Collateral",
    category: "Print & Brochures",
    monogram: "HP",
    variant: "grid",
    image: "/images/design/hospitality-collateral.png",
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
