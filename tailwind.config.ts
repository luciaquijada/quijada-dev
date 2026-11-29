import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          violet: "#7403F0",
          magenta: "#F804C9",
          orange: "#FB8B01",
          accent: "#FB8B01",
        },
      },
      backgroundImage: {
        "brand-gradient":
          "linear-gradient(135deg, #7403F0 0%, #F804C9 48%, #FB8B01 100%)",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
