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
        background: "#050505",
        surface: "#111111",
        primary: {
          blue: "#00E5FF",
          purple: "#8A2BE2",
          orange: "#FF3D00",
        }
      },
      backgroundImage: {
        "gradient-3motion": "linear-gradient(to right, #00E5FF, #8A2BE2, #FF3D00)",
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-subtle": "linear-gradient(to bottom right, #1a1a1a, #050505)",
      },
      fontFamily: {
        sans: ['var(--font-inter)'],
        display: ['var(--font-montserrat)'],
      }
    },
  },
  plugins: [],
};
export default config;
