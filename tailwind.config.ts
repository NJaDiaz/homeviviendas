import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#F5F0E8",
        "warm-white": "#FDFAF5",
        sand: "#D4C5A9",
        stone: "#9E8E78",
        terra: "#8B6F47",
        dark: "#1A1612",
        charcoal: "#2D2A26",
        gold: "#C4973A",
        "gold-light": "#E8C876",
        "text-body": "#3D3530",
      },
      fontFamily: {
        cormorant: ["var(--font-cormorant)", "serif"],
        dm: ["var(--font-dm-sans)", "sans-serif"],
      },
      keyframes: {
        heroIn: {
          from: { opacity: "0", transform: "translateY(40px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        scrollDown: {
          "0%":   { transform: "scaleY(0)", transformOrigin: "top" },
          "50%":  { transform: "scaleY(1)", transformOrigin: "top" },
          "51%":  { transform: "scaleY(1)", transformOrigin: "bottom" },
          "100%": { transform: "scaleY(0)", transformOrigin: "bottom" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to:   { opacity: "1" },
        },
        lineGrow: {
          from: { width: "0" },
          to:   { width: "100%" },
        },
      },
      animation: {
        heroIn:     "heroIn 1.2s cubic-bezier(0.22,1,0.36,1) both",
        scrollDown: "scrollDown 2s 1.5s infinite",
        fadeIn:     "fadeIn 2s 1s both",
      },
    },
  },
  plugins: [],
};
export default config;
