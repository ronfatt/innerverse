import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        midnight: "#05081f",
        cosmic: "#0b1238",
        nebula: "#9f5cff",
        aurora: "#38f8ff",
        roseglow: "#ff5edb",
        starlight: "#eef7ff"
      },
      boxShadow: {
        glow: "0 0 36px rgba(56, 248, 255, 0.28), 0 0 72px rgba(255, 94, 219, 0.18)",
        card: "0 22px 70px rgba(0, 0, 0, 0.38)"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
