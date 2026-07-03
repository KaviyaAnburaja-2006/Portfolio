import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#FFFFFF",
        muted: "#B8B8B8",
        ice: "#0F0A1F",
        mist: "#1A0E2E",
        sky: "#FF10F0",
        cornflower: "#00FFD4",
        lavender: "#FF10F0",
        navy: "#0F0A1F"
      },
      fontFamily: {
        heading: ["var(--font-playfair)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
        button: ["var(--font-poppins)", "sans-serif"]
      },
      boxShadow: {
        glow: "0 20px 80px rgba(73, 214, 182, 0.3)",
        glass: "0 24px 70px rgba(16, 21, 31, 0.14)"
      },
      backgroundImage: {
        mesh:
          "radial-gradient(circle at 18% 12%, rgba(255, 16, 240, .2), transparent 30%), radial-gradient(circle at 78% 8%, rgba(0, 255, 212, .15), transparent 28%), radial-gradient(circle at 50% 82%, rgba(255, 16, 240, .1), transparent 35%)"
      }
    }
  },
  plugins: []
};

export default config;
