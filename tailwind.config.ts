import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-heebo)", "sans-serif"],
      },
      colors: {
        pf: {
          bg: "#0d0e13",
          surface: "#13151c",
          surface2: "#1b1d27",
          surface3: "#222535",
          border: "#272b3b",
          border2: "#353a52",
          accent: "#c8f135",
          red: "#ff4d6d",
          yellow: "#ffd166",
          green: "#3ddc97",
          blue: "#5b9cf6",
          purple: "#a78bfa",
          orange: "#fb8b3c",
          text: "#ecedf3",
          text2: "#8b90ab",
          text3: "#50556b",
        },
      },
      borderRadius: {
        pf: "10px",
        "pf-sm": "7px",
      },
    },
  },
  plugins: [],
};
export default config;
