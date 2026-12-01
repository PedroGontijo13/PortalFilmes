import type { Config } from "tailwindcss";

export default {
  content: ["./src/components/**/*.{ts,tsx}", "./src/app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        night: "#15122B",
        dusk: "#211D40",
        panel: "#FFF4D6",
        letter: "#17151F",
        ticket: "#C8102E",
        bulb: "#FFC83D",
        haze: "#B9B4D6",
      },
      fontFamily: {
        marquee: ["var(--font-marquee)", "Impact", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
