import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#0F172A",
        accent: "#2563EB",
        hover: "#1D4ED8",
        background: "#FFFFFF",
        section: "#F8FAFC",
        textPrimary: "#1E293B",
        textSecondary: "#64748B",
        borderColor: "#E2E8F0",
      },
      fontFamily: {
        heading: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      borderRadius: {
        card: "16px",
        btn: "12px",
      },
      boxShadow: {
        soft: "0 2px 12px rgba(15, 23, 42, 0.06)",
        lift: "0 20px 40px rgba(15, 23, 42, 0.12)",
        nav: "0 1px 20px rgba(15, 23, 42, 0.06)",
      },
      transitionDuration: {
        300: "300ms",
      },
      maxWidth: {
        content: "1280px",
      },
    },
  },
  plugins: [],
};
export default config;
