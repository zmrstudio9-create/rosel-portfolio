import { Project } from "@/types";

/**
 * Single source of truth for every project card, case-study modal and
 * /projects/[slug] page. `slug` drives static generation — keep it stable.
 */
export const PROJECTS: Project[] = [
  /* ---------------------------------------------------------------- */
  /* FEATURED — RzelDubber Pro                                        */
  /* ---------------------------------------------------------------- */
  {
    id: "rzeldubber-pro",
    slug: "rzeldubber-pro",
    title: "RzelDubber Pro",
    categories: ["ai"],
    categoryLabel: "AI Engineering",
    description:
      "A desktop dubbing studio that separates dialogue, diarizes speakers, translates to Khmer and re-voices the result with neural TTS — then auto-paces it back onto the original timeline.",
    technologies: [
      "Python",
      "PyQt6",
      "ONNX Runtime",
      "UVR MDX-Net",
      "CAM++ / ERes2NetV2",
      "Edge-TTS",
      "VoxCPM2",
      "FFmpeg",
    ],
    role: "Architecture, ML Pipeline & Desktop UI",
    year: "2025 — 2026",
    visual: "ai",
    monogram: "RZ/D",
    githubUrl: "",
    liveUrl: "",
    featured: true,
    statusBadge: "ACTIVE PRODUCTION BUILD",
    metrics: [
      { label: "Pipeline Stages", value: "04" },
      { label: "TTS Providers", value: "2 · Edge-TTS + VoxCPM2" },
      { label: "Inference", value: "Local · CUDA / DirectML" },
      { label: "Target Language", value: "km-KH Khmer" },
    ],
    caseStudy: {
      overview:
        "RzelDubber Pro is a fully local, GPU-accelerated dubbing suite packaged as a native Windows desktop application. It takes a finished video, isolates the spoken dialogue, identifies every speaker, produces timecoded Khmer subtitles, synthesizes replacement voices and re-composes the result on a multi-track timeline.",
      challenge:
        "Cloud dubbing APIs charge per minute, leak source media to third-party servers, and cannot be tuned for Khmer prosody. A usable pipeline had to run entirely on a workstation, mix CUDA and DirectML devices, and survive the mismatch between translated sentence length and the original recording's timing.",
      solution:
        "Built a four-stage pipeline behind a PyQt6 studio shell: UVR MDX-Net stem separation on ONNX Runtime, CAM++ / ERes2NetV2 speaker diarization feeding timecoded Khmer SRT parsing, adaptive-paced synthesis across Edge-TTS and local VoxCPM2, and an FFmpeg-backed composition engine that auto-aligns generated audio to the original video timecodes.",
      status:
        "Active production build — separation, diarization and synthesis stages are operational; timeline auto-pace and batch export are under active optimization.",
      capabilities: [
        "Vocal / accompaniment stem separation with selectable MDX-Net checkpoints",
        "Multi-speaker diarization with per-cluster voice assignment",
        "Timecoded Khmer SRT ingestion, cue re-segmentation and romanization guardrails",
        "Adaptive pacing that stretches or trims synthesis to fit each original cue",
        "CapCut-style multi-track timeline with waveform scrubbing and A/V sync preview",
        "CUDA / DirectML device selection with automatic CPU fallback",
      ],
      architecture: {
        nodes: [
          { id: "01", label: "Stem Separation", sub: "UVR MDX-Net · ONNX Runtime" },
          { id: "02", label: "Diarize & Translate", sub: "CAM++ / ERes2NetV2 · Khmer SRT" },
          { id: "03", label: "Neural Synthesis", sub: "Edge-TTS · local VoxCPM2" },
          { id: "04", label: "Auto-Pace Studio", sub: "PyQt6 + FFmpeg composition" },
        ],
        providers: ["UVR MDX-Net ONNX", "CAM++ Diarization", "Edge-TTS", "VoxCPM2 Local"],
      },
      pipeline: [
        {
          step: "01",
          title: "Vocal & Stem Separation",
          engine: "UVR MDX-Net ONNX",
          detail:
            "Isolates clean dialogue from background music and SFX so the dubbing stage inherits an artefact-free vocal track and a reusable instrumental bed.",
          badge: "ONNX · CUDA / DirectML",
        },
        {
          step: "02",
          title: "Diarization & Khmer Translation",
          engine: "CAM++ & ERes2NetV2",
          detail:
            "Multi-speaker detection with voice clustering, then timecoded Khmer SRT parsing so every cue keeps its original in/out frames and speaker identity.",
          badge: "Speaker Clustering · SRT",
        },
        {
          step: "03",
          title: "Neural Voice Synthesis",
          engine: "Edge-TTS & Local VoxCPM2",
          detail:
            "Adaptive pacing across km-KH-PisethNeural / Sreymom voices with CUDA and WebGPU synthesis, matched per speaker cluster.",
          badge: "km-KH · GPU Synthesis",
        },
        {
          step: "04",
          title: "Auto-Pace Composition Studio",
          engine: "PyQt6 + FFmpeg Engine",
          detail:
            "CapCut-style multi-track timeline with automatic audio-to-video timecode sync, waveform preview and broadcast-ready muxing.",
          badge: "Timeline · FFmpeg Mux",
        },
      ],
    },
  },

  /* ---------------------------------------------------------------- */
  /* Rzloader — batch downloader & transcoder                         */
  /* ---------------------------------------------------------------- */
  {
    id: "rzloader",
    slug: "rzloader",
    title: "Rzloader",
    categories: ["ai"],
    categoryLabel: "Desktop Tooling · AI Pipeline Support",
    description:
      "High-speed batch video downloader and FFmpeg H.264 media converter with episode auto-splitting, SQLite history and offline device-ID licensing.",
    technologies: [
      "Python",
      "PyQt6",
      "FFmpeg",
      "yt-dlp Core",
      "SQLite",
      "Device-ID Licensing",
    ],
    role: "Application Design & Engineering",
    year: "2026",
    visual: "ai",
    monogram: "RZ/L",
    githubUrl: "",
    liveUrl: "",
    featured: false,
    statusBadge: "PRODUCTION BUILD",
    metrics: [
      { label: "Queue Model", value: "Parallel worker pool" },
      { label: "Output Codec", value: "H.264 / AAC · MP4" },
      { label: "History Store", value: "Local SQLite" },
      { label: "Licensing", value: "Offline device-ID" },
    ],
    caseStudy: {
      overview:
        "Rzloader is a Windows desktop utility built to archive long-form episodic media at speed. It queues batch URL lists, transcodes to a consistent H.264 delivery profile, detects episode boundaries inside single-file recordings and splits them automatically, and keeps a queryable SQLite history of every completed job.",
      challenge:
        "Existing downloaders choked on large multi-episode batches, produced inconsistent output codecs, and offered no record of what had already been processed — forcing manual reconciliation of hundreds of files.",
      solution:
        "A PyQt6 front end drives a worker pool that streams into an FFmpeg transcode pipeline pinned to one H.264 profile. Chapter and silence-scan detection derive episode split points, results are written to SQLite with resume-safe state, and distribution is controlled by an offline machine-fingerprint license so the tool works with no network dependency.",
      status: "Production build in daily use for media acquisition and normalization.",
      capabilities: [
        "Batch URL queue with parallel worker pool and live throughput metering",
        "Uniform FFmpeg H.264 / AAC conversion profile for predictable delivery",
        "Automatic episode splitting from chapter markers and silence boundaries",
        "SQLite job history with resume-after-crash and duplicate suppression",
        "Offline device-ID license validation — no phone-home, no account server",
      ],
      architecture: {
        nodes: [
          { id: "01", label: "Batch Queue", sub: "URL list ingest · worker pool" },
          { id: "02", label: "Transcode Engine", sub: "FFmpeg H.264 / AAC profile" },
          { id: "03", label: "Episode Splitter", sub: "Chapter & silence boundary scan" },
          { id: "04", label: "History & License", sub: "SQLite ledger · device-ID gate" },
        ],
      },
    },
  },

  /* ---------------------------------------------------------------- */
  /* AI Portrait & Skin Retouching Studio                             */
  /* ---------------------------------------------------------------- */
  {
    id: "ai-portrait-retouch-studio",
    slug: "ai-portrait-retouch-studio",
    title: "AI Portrait & Skin Retouching Studio",
    categories: ["ai", "design"],
    categoryLabel: "AI Engineering · Imaging",
    description:
      "Local ONNX Runtime GPU desktop tool for RAW portrait retouching, semantic face parsing, and automated ID-photo print layouts.",
    technologies: [
      "ONNX Runtime",
      "CUDA",
      "Face Parsing",
      "RAW (.NEF) Pipeline",
      "PyQt6",
      "Print Layout Automation",
    ],
    role: "Computer Vision & Desktop Application",
    year: "2026",
    visual: "ai",
    monogram: "RZ/P",
    githubUrl: "",
    liveUrl: "",
    featured: false,
    statusBadge: "ACTIVE PRODUCTION BUILD",
    metrics: [
      { label: "Inference", value: "ONNX Runtime · CUDA GPU" },
      { label: "Input", value: "RAW .NEF + 16-bit TIFF" },
      { label: "Masking", value: "Semantic face & skin parsing" },
      { label: "Output", value: "Print-ready ID contact sheets" },
    ],
    caseStudy: {
      overview:
        "A retouching studio that runs entirely on local hardware. It ingests camera RAW, parses facial regions semantically, applies frequency-separated skin retouching and tone harmonization non-destructively, and finishes by laying approved portraits onto standard ID-photo print sheets.",
      challenge:
        "Commercial retouching suites are subscription-licensed, destructive to RAW data, and blind to the Khmer ID-photo conventions that local studio work actually requires. Retouching hundreds of portraits by hand was not economically viable.",
      solution:
        "Face-parsing segmentation models execute on ONNX Runtime with CUDA acceleration, producing skin, brow, eye and lip masks that drive targeted frequency separation and blemish passes. A RAW demosaic front end preserves 16-bit data, retouch strength stays adjustable after processing, and a layout module imposes verified print geometry onto A4 and 4R sheets for direct lab output.",
      status:
        "Active production build — segmentation, retouch and ID layout stages are in daily commercial use.",
      capabilities: [
        "Non-destructive RAW (.NEF) ingestion with 16-bit working space",
        "Semantic face parsing: skin, brow, eye, lip and hair region masks",
        "Frequency-separation skin retouch with adjustable, re-editable intensity",
        "Batch tone and skin-tone harmonization across a whole shoot",
        "Automated ID-photo print layouts with verified crop geometry and bleed",
        "Fully offline inference — client portrait data never leaves the machine",
      ],
      architecture: {
        nodes: [
          { id: "01", label: "RAW Ingest", sub: ".NEF demosaic · 16-bit linear" },
          { id: "02", label: "Face Parsing", sub: "ONNX segmentation masks" },
          { id: "03", label: "Retouch Engine", sub: "Frequency separation passes" },
          { id: "04", label: "Print Layout", sub: "ID geometry · A4 / 4R sheets" },
        ],
      },
    },
  },

  /* ---------------------------------------------------------------- */
  /* Telegram Mini Apps & KHQR Monetization Suite                     */
  /* ---------------------------------------------------------------- */
  {
    id: "telegram-khqr-suite",
    slug: "telegram-khqr-suite",
    title: "Telegram Mini Apps & KHQR Monetization Suite",
    categories: ["web"],
    categoryLabel: "Web Development · Telegram",
    description:
      "Full-stack short-drama streaming Mini Apps — Phsar Roeung, AKCTV and Pink TV — on Vercel and Supabase with automated Bakong KHQR payment verification.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Telegram Mini Apps API",
      "Supabase",
      "Vercel",
      "Bakong KHQR",
      "Webhook Verification",
    ],
    role: "Full-Stack Architecture & Payment Integration",
    year: "2025 — 2026",
    visual: "web",
    monogram: "RZ/T",
    githubUrl: "",
    liveUrl: "",
    featured: false,
    statusBadge: "LIVE IN PRODUCTION",
    metrics: [
      { label: "Deployed Apps", value: "3 Mini Apps" },
      { label: "Hosting", value: "Vercel + Supabase" },
      { label: "Payments", value: "Bakong KHQR · automated" },
      { label: "Auth", value: "Telegram initData" },
    ],
    caseStudy: {
      overview:
        "A family of Telegram Mini Apps built for Khmer short-form drama distribution. Each client streams episode libraries, unlocks premium titles through Bakong KHQR payment, and gets access provisioned automatically the moment the network confirms the transaction.",
      challenge:
        "Cambodian audiences pay through KHQR rather than cards, and a Mini App has no server-side session of its own. Manual payment confirmation meant users waited on an operator before they could watch — the single largest source of churn.",
      solution:
        "Next.js on Vercel provides the streaming front end; Supabase holds users, episodes, entitlements and viewing analytics. Telegram initData is HMAC-verified server-side to establish identity, unpaid episodes are gated at the edge, and a Bakong KHQR webhook flips entitlement rows the instant settlement arrives, with a polling reconciliation job as a safety net.",
      status:
        "Live in production across three Mini App properties with automated KHQR settlement handling.",
      capabilities: [
        "Telegram initData HMAC verification for passwordless Mini App sessions",
        "Supabase row-level security governing episode and premium entitlements",
        "Bakong KHQR dynamic QR generation with automated webhook settlement",
        "Reconciliation polling job to recover missed payment callbacks",
        "Adaptive-hLS episode streaming with resume-from-position playback",
        "Viewing analytics per title, per episode and per referrer",
      ],
      architecture: {
        nodes: [
          { id: "01", label: "Mini App Client", sub: "Next.js on Vercel edge" },
          { id: "02", label: "Identity", sub: "Telegram initData HMAC" },
          { id: "03", label: "Data & Media", sub: "Supabase RLS + storage" },
          { id: "04", label: "Settlement", sub: "Bakong KHQR webhook" },
        ],
        providers: ["Phsar Roeung", "AKCTV", "Pink TV"],
      },
    },
  },

  /* ---------------------------------------------------------------- */
  /* Smart QR Employee Attendance System                              */
  /* ---------------------------------------------------------------- */
  {
    id: "smart-qr-attendance",
    slug: "smart-qr-attendance",
    title: "Smart QR Employee Attendance System",
    categories: ["web"],
    categoryLabel: "Web Development · Automation",
    description:
      "Serverless PWA for QR-based staff attendance built on Vanilla JS, Tailwind CSS and Google Apps Script, with Sheets storage, real-time Telegram alerts and printable A4 reports.",
    technologies: [
      "Vanilla JavaScript",
      "Tailwind CSS",
      "PWA / Service Worker",
      "Google Apps Script",
      "Google Sheets API",
      "Telegram Bot API",
    ],
    role: "End-to-End Build: Design, Frontend & Backend",
    year: "2025",
    visual: "web",
    monogram: "RZ/A",
    githubUrl: "",
    liveUrl: "",
    featured: false,
    statusBadge: "DEPLOYED · OPERATIONAL",
    metrics: [
      { label: "Backend", value: "Google Apps Script (serverless)" },
      { label: "Store", value: "Google Sheets ledger" },
      { label: "Alerts", value: "Telegram Bot · real time" },
      { label: "Reports", value: "Print-ready A4 export" },
    ],
    caseStudy: {
      overview:
        "A zero-infrastructure attendance system for small businesses. Staff scan a rotating QR posted at the entrance, the PWA records a timestamped check-in against a Google Sheet, a Telegram bot notifies the supervisor instantly, and managers export formatted A4 attendance reports without touching a spreadsheet.",
      challenge:
        "Commercial HR platforms are priced for enterprises and require servers nobody at this scale would maintain. The system had to run on a free tier, work offline on a cheap phone, and still produce documents a manager would accept.",
      solution:
        "A Vanilla JS PWA with a service worker caches the shell for dead-spot reliability and uses the device camera for QR scanning. Google Apps Script acts as the API layer writing to a Google Sheet as the ledger, duplicate and out-of-window scans are rejected with rotating-token validation, the Telegram Bot API pushes live check-in events, and a server-side template renders paginated A4 reports for print or PDF.",
      status: "Deployed and operational — runs entirely on free Google infrastructure.",
      capabilities: [
        "Rotating QR token validation to block replayed or photographed check-ins",
        "Offline-capable PWA shell with service-worker caching on low-end phones",
        "Google Apps Script API layer writing a timestamped Sheets ledger",
        "Real-time Telegram supervisor alerts for arrival, late-check-in and exit",
        "Paginated A4 attendance reports with monthly aggregation, print or PDF",
        "Zero server cost — the entire stack lives on free-tier Google services",
      ],
      architecture: {
        nodes: [
          { id: "01", label: "Scan", sub: "PWA camera · rotating QR token" },
          { id: "02", label: "Validate", sub: "Apps Script anti-replay check" },
          { id: "03", label: "Record", sub: "Google Sheets timestamped ledger" },
          { id: "04", label: "Notify & Report", sub: "Telegram alerts · A4 export" },
        ],
      },
    },
  },

  /* ---------------------------------------------------------------- */
  /* ROZEL Portfolio V2/V3                                            */
  /* ---------------------------------------------------------------- */
  {
    id: "portfolio-v2",
    slug: "portfolio-v2",
    title: "ROZEL Portfolio",
    categories: ["web", "design"],
    categoryLabel: "Web Development · UI/UX",
    description:
      "A production-grade Next.js 15, React 19 and TypeScript portfolio that connects Swiss editorial grid discipline with dark glassmorphism and technical systems visualization.",
    technologies: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
    role: "Design, Frontend Architecture & Implementation",
    year: "2026",
    visual: "web",
    monogram: "R/V3",
    githubUrl: "https://github.com/zmrstudio9-create/rosel-portfolio",
    liveUrl: "https://rosel-portfolio.vercel.app",
    featured: true,
    statusBadge: "PRODUCTION DEPLOYED",
    metrics: [
      { label: "Framework", value: "Next.js 15 App Router" },
      { label: "Type Safety", value: "Strict TypeScript" },
      { label: "Data Layer", value: "Typed modules + ISR" },
      { label: "Deploy", value: "Vercel edge" },
    ],
    caseStudy: {
      overview:
        "A complete rebuild of the personal portfolio into a high-performance Creative Technologist showcase on the Next.js App Router, with typed data modules driving cards, case-study modals and static project pages from one source.",
      challenge:
        "Balancing dark aesthetic visual drama with strict web performance, WCAG contrast accessibility, and modular TypeScript scalability — while keeping a light theme genuinely usable.",
      solution:
        "Implemented an asymmetric Swiss editorial layout, server-rendered components with targeted client interactivity, CSS-variable design tokens shared by both themes, glassmorphic surface utilities, a single section-numbering map that keeps the navbar and every eyebrow synchronized, and statically generated dynamic project routes.",
      status: "Production build deployed with zero unverified claims.",
      capabilities: [
        "Typed data modules as the single source for cards, modals and routes",
        "Static generation of every /projects/[slug] case study",
        "GitHub ISR caching with graceful local fallback",
        "Light/dark theming driven by CSS custom properties",
      ],
    },
  },
];

export const PROJECT_FILTERS = [
  { id: "all", label: "All Projects" },
  { id: "ai", label: "AI & Desktop Tools" },
  { id: "web", label: "Web & Telegram" },
  { id: "design", label: "Creative Design" },
  { id: "networking", label: "Networking" },
];

/** The headline showcase used by section 03 and the AI architecture panel. */
export const FEATURED_PROJECT: Project =
  PROJECTS.find((p) => p.slug === "rzeldubber-pro") ?? PROJECTS[0];
