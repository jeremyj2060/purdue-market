import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: "#fdf8ef",
          100: "#faefd5",
          200: "#f4dcaa",
          300: "#edc474",
          400: "#e4a43c",
          500: "#CFB991",
          600: "#c9a44e",
          700: "#a7833c",
          800: "#876935",
          900: "#6e562e",
          950: "#3b2d16",
        },
        purdue: {
          black: "#000000",
          gold: "#CFB991",
          "old-gold": "#B1946A",
          "rush": "#DAAA00",
          dust: "#EBD99F",
          steel: "#555960",
          cool: "#6F727B",
          railway: "#9D9795",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
