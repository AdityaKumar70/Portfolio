import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      colors: {
        bg: "#0a0a0f",
        surface: "#12121a",
        card: "#1a1a28",
        border: "#2a2a40",
        purple: {
          dim: "#5b4b8a",
          soft: "#c4b5fd",
          glow: "#a78bfa",
        },
        pink: {
          dim: "#8b3a5f",
          soft: "#f9a8c9",
          glow: "#e879a0",
        },
        mint: {
          soft: "#86efac",
          glow: "#4ade80",
        },
        ink: {
          primary: "#f0eeff",
          secondary: "#9990bb",
          muted: "#5a5478",
        },
      },
      animation: {
        "spin-slow": "spin 12s linear infinite",
        "glow-pulse": "glowPulse 3s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        glowPulse: {
          "0%,100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
