import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        depth: "#0E1E2C",
        "signal-blue": "#1666C2",
        sky: "#5BA3F5",
        slate: "#3D5E7C",
        "electric-teal": "#00E5FF",
        ice: "#F0F7FF",
        alabaster: "#F8F9FA",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      keyframes: {
        "arc-pulse": {
          "0%, 100%": { opacity: "0.4", strokeDashoffset: "0" },
          "50%": { opacity: "0.8", strokeDashoffset: "-40" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "arc-pulse": "arc-pulse 4s ease-in-out infinite",
        "fade-up": "fade-up 0.6s ease-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;
