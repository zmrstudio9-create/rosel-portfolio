import { ExpertiseArea } from "@/types";

/**
 * The four core pillars of section 02.
 * `id` is used for icon + toolchain lookup in components/sections/Expertise.tsx —
 * keep them in sync.
 */
export const EXPERTISE_AREAS: ExpertiseArea[] = [
  {
    id: "creative-design",
    index: "01",
    symbol: "✦",
    title: "Creative Design & Brand Systems",
    description:
      "Identity systems rooted in Khmer visual language, taken from the first sketch through press-ready production and motion.",
    skills: [
      "Brand Identity & Khmer Kbach Monograms",
      "Commercial Posters & Print Prepress",
      "Motion Graphics & Video Localization",
      "Photo Retouching & Colour Grading",
    ],
    highlight: true,
  },
  {
    id: "ai-engineering",
    index: "02",
    symbol: "AI",
    title: "AI Engineering & Desktop Apps",
    description:
      "Local-first inference engines packaged as real desktop software — GPU-accelerated, offline-capable, no per-call API billing.",
    skills: [
      "Local ONNX Runtime Inference (CUDA / DirectML)",
      "Python & PyQt6 Desktop Studios",
      "UVR MDX-Net Vocal Separation",
      "Speaker Diarization (CAM++ / ERes2NetV2)",
      "Neural TTS (Edge-TTS & VoxCPM2)",
    ],
  },
  {
    id: "web-development",
    index: "03",
    symbol: "</>",
    title: "Web & Telegram Ecosystems",
    description:
      "Typed, server-rendered web apps and Telegram Mini Apps with payment verification wired end to end.",
    skills: [
      "Next.js 15 & TypeScript Applications",
      "Tailwind CSS & Serverless PWAs",
      "Telegram Mini Apps & Bots",
      "Supabase, Google Apps Script & Bakong KHQR Payment Integrations",
    ],
  },
  {
    id: "networking-it",
    index: "04",
    symbol: "⌘",
    title: "Networking & IT Infrastructure",
    description:
      "Production routing and directory services for real small-enterprise networks — configured, documented and monitored.",
    skills: [
      "MikroTik RouterOS: PPPoE Server, VLANs, L2TP VPN, QoS Queues, Firewall",
      "Windows Server 2019: Active Directory, Domain Controller, GPO",
      "Centralized User & Data Management",
      "Hardware & Mobile Firmware Diagnostics",
    ],
  },
];

/** Tooling chips rendered inside each expertise pillar. */
export const EXPERTISE_TOOLCHAIN: Record<string, string[]> = {
  "creative-design": ["Photoshop", "Illustrator", "After Effects", "Lightroom"],
  "ai-engineering": ["ONNX Runtime", "PyQt6", "CUDA", "DirectML", "FFmpeg"],
  "web-development": ["Next.js 15", "TypeScript", "Tailwind CSS", "Supabase", "Bakong KHQR"],
  "networking-it": ["RouterOS", "WinBox", "Windows Server 2019", "AD DS", "GPO"],
};
