import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        neutralBlue: "#003355",
        foreground: "#ffffff",
        deepNavyBlue: "#002144",
        abyss: "#00172f",
        darkSeaGreen: "#004466",
        softAqua: "#66aabb",
        gold: "#e0b354",
      },
      fontFamily: {
        sans: ["var(--font-geist)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
        pirate: ["var(--font-pirata)", "serif"],
      },
      animation: {
        sail: "sail 6s ease-in-out infinite",
        drift: "drift 14s ease-in-out infinite",
        twinkle: "twinkle 4s ease-in-out infinite",
        sway: "sway 5s ease-in-out infinite",
        lightning: "lightning 11s linear infinite",
        moveForever1: "moveForever1 10s linear infinite",
        moveForever2: "moveForever2 8s linear infinite",
        moveForever3: "moveForever3 6s linear infinite",
        moveForever4: "moveForever4 4s linear infinite",
      },
      keyframes: {
        sail: {
          "0%, 100%": { transform: "translateY(0) rotate(-2.5deg)" },
          "50%": { transform: "translateY(-7px) rotate(2.5deg)" },
        },
        drift: {
          "0%, 100%": { transform: "translateX(0)" },
          "50%": { transform: "translateX(-14px)" },
        },
        sway: {
          "0%, 100%": { transform: "rotate(-5deg)" },
          "50%": { transform: "rotate(5deg)" },
        },
        twinkle: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.3" },
        },
        lightning: {
          "0%, 90%, 92%, 94%, 100%": { opacity: "0" },
          "91%": { opacity: "0.12" },
          "93%": { opacity: "0.2" },
        },
        moveForever1: {
          "0%": { transform: "translate(85px, 0%)" },
          "100%": { transform: "translate(-90px, 0%)" },
        },
        moveForever2: {
          "0%": { transform: "translate(-90px, 0%)" },
          "100%": { transform: "translate(85px, 0%)" },
        },
        moveForever3: {
          "0%": { transform: "translate(85px, 0%)" },
          "100%": { transform: "translate(-90px, 0%)" },
        },
        moveForever4: {
          "0%": { transform: "translate(-90px, 0%)" },
          "100%": { transform: "translate(85px, 0%)" },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
