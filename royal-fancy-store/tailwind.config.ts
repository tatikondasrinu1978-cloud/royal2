import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        royal: {
          50: "#f7f4ff",
          100: "#eee8ff",
          500: "#7447ff",
          600: "#5a2fe6",
          700: "#4621bd",
          950: "#1f123f"
        },
        leaf: "#14855f",
        coral: "#ef5b4b",
        ink: "#12131a"
      },
      boxShadow: {
        soft: "0 18px 50px rgba(18, 19, 26, 0.10)"
      }
    }
  },
  plugins: []
};

export default config;
