import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B0F0D",
        pitch: "#121815",
        surface: "#171F1B",
        line: "#26302B",
        paper: "#ECE7DC",
        xolos: {
          red: "#C81E3A",
          dark: "#7A0F22",
        },
        gold: "#D4AF37",
        turf: "#2F6B4F",
        muted: "#8A9691",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        mono: ["var(--font-mono)"],
        body: ["var(--font-body)"],
      },
      backgroundImage: {
        grain: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.035) 1px, transparent 0)",
      },
      backgroundSize: {
        grain: "16px 16px",
      },
    },
  },
  plugins: [],
};
export default config;
