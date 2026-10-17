import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "rgb(var(--void-rgb) / <alpha-value>)",
        parchment: {
          DEFAULT: "rgb(var(--parchment-rgb) / <alpha-value>)",
          dim: "rgb(var(--parchment-dim-rgb) / <alpha-value>)",
        },
        ink: {
          DEFAULT: "rgb(var(--ink-rgb) / <alpha-value>)",
          light: "rgb(var(--ink-light-rgb) / <alpha-value>)",
        },
        card: "rgb(var(--card-rgb) / <alpha-value>)",
        brown: {
          DEFAULT: "rgb(var(--brown-rgb) / <alpha-value>)",
          light: "var(--color-brown-light)",
          dark: "var(--color-brown-dark)",
        },
        era: {
          "01": "#b8864f",
          "02": "#a87a4a",
          "03": "#9a7040",
          "04": "#6b7a4b",
          "05": "#b89030",
          "06": "#8878b0",
          "07": "#6b5d4b",
          "08": "#8a5068",
          "09": "#b04a3a",
          "10": "#5d7040",
          "11": "#4a8898",
          "12": "#3a70b8",
          "13": "#7a4ab0",
        },
      },
      fontFamily: {
        heading: ["var(--font-playfair)", "Playfair Display", "serif"],
        body: ["var(--font-dm-sans)", "DM Sans", "sans-serif"],
        mono: ["var(--font-jetbrains)", "JetBrains Mono", "monospace"],
      },
      fontSize: {
        "era-number": ["clamp(6rem, 15vw, 12rem)", { lineHeight: "1" }],
        "hero-title": ["clamp(3rem, 8vw, 6.5rem)", { lineHeight: "1.05" }],
        "era-title": ["clamp(1.75rem, 4vw, 2.5rem)", { lineHeight: "1.15" }],
      },
      spacing: {
        "section": "8rem",
        "section-sm": "4rem",
        "section-gap": "7.5rem",
      },
      // Hairline alphas used for dividers (border-parchment/8 etc.); not in
      // Tailwind's default opacity scale, so without these the classes
      // silently drop and borders fall back to full-strength currentColor.
      opacity: {
        "6": "0.06",
        "8": "0.08",
      },
      maxWidth: {
        "content": "82rem",
        "narrow": "48rem",
        "card": "420px",
      },
      animation: {
        "fade-in": "fadeIn 0.8s ease-out forwards",
        "slide-up": "slideUp 0.8s ease-out forwards",
        "pulse-slow": "pulse 3s ease-in-out infinite",
        "chevron-bounce": "chevronBounce 2s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        chevronBounce: {
          "0%, 100%": { transform: "translateY(0)", opacity: "0.6" },
          "50%": { transform: "translateY(10px)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
