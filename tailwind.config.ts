import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          50: "#faf8f5",
          100: "#f0ebe3",
          200: "#ddd4c8",
          300: "#b8aa98",
          400: "#8f7d6a",
          500: "#6b5a4a",
          600: "#524438",
          700: "#3d3229",
          800: "#2a221c",
          900: "#1a1512",
          950: "#0f0c0a",
        },
        accent: {
          DEFAULT: "#c45c26",
          light: "#e07a3f",
          dark: "#9a4518",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "fade-in": "fadeIn 0.5s ease-out forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
