import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx}",
  ],
  // `dark:` variants resolve against the theme attribute set by ThemeProvider.
  darkMode: ["selector", '[data-theme="dark"]'],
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
          DEFAULT: "var(--accent)",
          hover: "var(--accent-hover)",
          glow: "var(--accent-glow)",
          dim: "var(--accent-dim)",
          ink: "var(--accent-ink)",
          cyan: "var(--accent-1)",
          cobalt: "var(--accent-2)",
          indigo: "var(--accent-3)",
        },
        border: "var(--border)",
        "border-subtle": "var(--border-subtle)",
        glass: {
          DEFAULT: "var(--glass-fill)",
          border: "var(--glass-border)",
          spec: "var(--glass-spec)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Plus Jakarta Sans", "sans-serif"],
        label: ["var(--font-label)", "JetBrains Mono", "monospace"],
        body: ["var(--font-body)", "Inter", "sans-serif"],
      },
      borderRadius: {
        card: "28px",
        module: "18px",
        shell: "32px",
      },
      boxShadow: {
        glass: "inset 0 1px 0 0 rgba(255,255,255,0.22), 0 20px 40px -15px rgba(0,0,0,0.45)",
        "glass-lg": "inset 0 1px 0 0 rgba(255,255,255,0.28), 0 34px 70px -22px rgba(2,6,23,0.75)",
        "glass-pill": "inset 0 1px 0 0 rgba(255,255,255,0.3)",
        accent: "0 14px 30px -12px var(--accent-glow)",
      },
      maxWidth: {
        shell: "1320px",
        prose: "68ch",
      },
      // Extra opacity steps so hairline glass borders (white/12, white/22 …) resolve.
      opacity: {
        "4": "0.04",
        "6": "0.06",
        "7": "0.07",
        "12": "0.12",
        "18": "0.18",
        "22": "0.22",
        "28": "0.28",
        "35": "0.35",
        "45": "0.45",
        "55": "0.55",
        "65": "0.65",
        "85": "0.85",
      },
    },
  },
  plugins: [],
};

export default config;
