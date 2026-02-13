import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        bg: "#120014",
        card: "#220026",
        hot: "#ff2e63",
        blush: "#ff7eb6",
        mint: "#1edd9a",
        clown: "#ffcc29"
      },
      boxShadow: {
        pop: "0 14px 44px rgba(255, 46, 99, 0.35)"
      },
      backgroundImage: {
        "noise-grid":
          "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.09) 1px, transparent 0)"
      }
    }
  },
  plugins: []
};

export default config;
