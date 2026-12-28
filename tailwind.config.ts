import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#080808",
        coal: "#0d0d0d",
        charcoal: "#141414",
        smoke: "#1b1b1a",
        bone: "#f3f0e9",
        boneDim: "#d8d3c8",
        ash: "#85827c",
        bronze: "#d8c6a5",
        ember: "#e56b4f",
        line: "rgba(243,240,233,0.14)",
      },
      fontFamily: {
        serif: ['"Cormorant Garamond Variable"', "Georgia", "serif"],
        sans: ['"Inter Variable"', "system-ui", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.35em",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        kenburns: {
          "0%": { transform: "scale(1) translateY(0)" },
          "100%": { transform: "scale(1.12) translateY(-2%)" },
        },
        pulseRing: {
          "0%": { transform: "scale(1)", opacity: "0.6" },
          "100%": { transform: "scale(1.8)", opacity: "0" },
        },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        kenburns: "kenburns 18s ease-in-out infinite alternate",
        pulseRing: "pulseRing 2.4s ease-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
