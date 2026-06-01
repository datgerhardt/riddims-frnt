import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        riddim: {
          green: "#22c55e",
          ink: "#111111",
          paper: "#eef0ea",
          card: "#f3f4ee",
          // Dark app palette
          bg: "#0a0a0a",
          surface: "#141414",
          surfaceHover: "#1e1e1e",
          border: "#2a2a2a",
          spotify: "#1db954",
        },
      },
      fontFamily: {
        // Landing page (unchanged)
        display: ["var(--font-display)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
        // Dark app
        oswald: ["var(--font-oswald)", "sans-serif"],
        sans: ["var(--font-inter)", "sans-serif"],
        spaceMono: ["var(--font-space)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
