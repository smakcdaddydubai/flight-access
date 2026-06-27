import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#F6F1E7",
        ivory: "#FBF8F1",
        sand: "#EFE7D7",
        charcoal: "#1A1A1A",
        ink: "#0E0E0E",
        gold: "#B8924E",
        "gold-soft": "#C9A86A",
        "gold-pale": "#E7D5AE",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        brand: "0.45em",
        wide2: "0.2em",
      },
      boxShadow: {
        soft: "0 18px 50px -24px rgba(26,26,26,0.25)",
        card: "0 24px 60px -34px rgba(26,26,26,0.35)",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.9s cubic-bezier(0.22,1,0.36,1) both",
        fadeIn: "fadeIn 1.2s ease both",
      },
    },
  },
  plugins: [],
};

export default config;
