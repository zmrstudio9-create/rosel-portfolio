# ROZEL Portfolio

A modern, high-performance personal portfolio for **PO ROSEL — Creative Designer & AI/Web Engineer**, specializing in **Networking & IT Infrastructure**. Built on **Next.js 15 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS**.

---

## Technology Stack

- **Framework**: Next.js 15 (App Router, Server & Client Components)
- **Library**: React 19
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS + Custom CSS Variables
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Deployment**: Vercel

---

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Local Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### 3. Production Build & Validation
```bash
npm run build
npm start
```

---

## Project Structure

```
├── app/
│   ├── layout.tsx            # Root layout with fonts, metadata, and theme provider
│   ├── page.tsx              # Main portfolio homepage
│   ├── globals.css           # Design tokens, custom grid styles, and animations
│   ├── robots.ts             # Automated SEO robots configuration
│   ├── sitemap.ts            # Automated XML sitemap generation
│   ├── api/
│   │   └── github/route.ts   # Cached GitHub repository proxy endpoint
│   └── projects/
│       └── [slug]/page.tsx   # Dynamic case study route with SSG
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx        # Responsive editorial glass navigation
│   │   └── Footer.tsx        # Footer with live GMT+7 Phnom Penh clock
│   ├── sections/
│   │   ├── Hero.tsx          # Asymmetric two-column hero with portrait stage
│   │   ├── About.tsx         # Split-heading narrative & practice principles
│   │   ├── Expertise.tsx     # 4-card interactive bento grid
│   │   ├── Projects.tsx      # Filterable project gallery with modal case studies
│   │   ├── AiShowcase.tsx    # Rzeldubber multi-model voice synthesis architecture
│   │   ├── DesignPortfolio.tsx # Visual brand identity & concept lightbox gallery
│   │   ├── NetworkingSection.tsx # Interactive network topology & CLI diagnostic
│   │   ├── GitHubShowcase.tsx # Live GitHub repository cards & fallback UI
│   │   ├── Timeline.tsx      # Chronological career experience timeline
│   │   └── Contact.tsx       # Contact form with direct mailto orchestration
│   └── providers/
│       └── ThemeProvider.tsx # Dark/Light theme state management
├── data/
│   ├── config.ts             # Site metadata, telemetry, and contact settings
│   ├── projects.ts           # Typed project case studies
│   ├── career.ts             # Verified career timeline milestones
│   ├── expertise.ts          # Core technical & creative pillars
│   └── designWork.ts         # Creative portfolio gallery records
├── lib/
│   ├── github.ts             # Resilient GitHub data fetcher with ISR
│   └── utils.ts              # Tailwind class merging utility
├── public/
│   ├── assets/               # Local static assets & portrait files
│   └── favicon.svg           # Site favicon
└── types/
    └── index.ts              # TypeScript definitions for all domain entities
```

---

## Deploying to Vercel

1. Push this repository to GitHub.
2. In Vercel, select **Add New → Project** and import the repository.
3. Vercel automatically detects the **Next.js** framework preset.
4. Deploy. Next.js App Router, image optimization, dynamic routes, and static pages will be generated on Vercel's Edge Network automatically.
