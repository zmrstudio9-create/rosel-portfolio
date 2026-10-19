import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: ["class", '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        background: "var(--bg)",
        surface: "var(--surface)",
        "surface-card": "var(--surface-card)",
        "text-primary": "var(--text-primary)",
        "text-secondary": "var(--text-secondary)",
        accent: {
          DEFAULT: "#D9FF00",
          hover: "#c4e800",
          glow: "rgba(217, 255, 0, 0.25)",
          dim: "rgba(217, 255, 0, 0.1)",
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
        accent: "0 0 35px rgba(217, 255, 0, 0.3)",
      },
    },
  },
  plugins: [],
};

export default config;
