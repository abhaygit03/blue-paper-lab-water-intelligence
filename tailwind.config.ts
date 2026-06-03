import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0f172a",
        aqua: "#0891b2",
        lagoon: "#0f766e"
      },
      boxShadow: {
        soft: "0 24px 60px -30px rgba(15, 23, 42, 0.45)"
      }
    }
  },
  plugins: []
};

export default config;
