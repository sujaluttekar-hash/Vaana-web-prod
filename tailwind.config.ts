import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: { DEFAULT: "#1F2B22", deep: "#141C16", moss: "#3A4A3B" },
        ivory: { DEFAULT: "#F4EFE6", warm: "#EDE6D8" },
        beige: "#D8CCB6",
        stone: "#9A968C",
        wood: "#8A6A4A",
        ember: "#C9A46A",
      },
      fontFamily: {
        serif: ['"Cormorant Garamond Variable"', "Georgia", "serif"],
        sans: ['"Inter Variable"', "system-ui", "sans-serif"],
      },
      letterSpacing: { widest2: "0.32em" },
    },
  },
  plugins: [],
};
export default config;
