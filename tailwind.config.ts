import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: ["class", '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        background: "var(--bg)",
        "background-elevated": "var(--bg-elevated)",
        surface: "var(--surface)",
        "surface-card": "var(--surface-card)",
        "text-primary": "var(--text-primary)",
        "text-secondary": "var(--text-secondary)",
        accent: {
          DEFAULT: "#D4FF00",
          hover: "#bfe600",
          glow: "rgba(212, 255, 0, 0.25)",
          dim: "rgba(212, 255, 0, 0.1)",
        },
        border: "var(--border)",
        "border-subtle": "var(--border-subtle)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Space Grotesk", "sans-serif"],
        label: ["var(--font-label)", "IBM Plex Mono", "monospace"],
        body: ["var(--font-body)", "Inter", "sans-serif"],
      },
      boxShadow: {
        editorial: "0 30px 80px rgba(0, 0, 0, 0.6)",
        accent: "0 0 35px rgba(212, 255, 0, 0.3)",
        glass: "inset 0 1px 0 0 rgba(255,255,255,0.06), 0 18px 50px -12px rgba(0,0,0,0.65)",
      },
      maxWidth: {
        shell: "1320px",
        prose: "68ch",
      },
    },
  },
  plugins: [],
};

export default config;
