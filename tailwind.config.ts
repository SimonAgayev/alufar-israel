import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        alufar: {
          black: "#050607",
          charcoal: "#080A0D",
          glass: "#10161B",
          gold: "#C9A46A"
        }
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Arial", "sans-serif"]
      },
      boxShadow: {
        gold: "0 0 42px rgba(201, 164, 106, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
