import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        probill: {
          red: "#FF3B30",
          dark: "#0a0a0a",
          light: "#f5f5f5",
        },
      },
    },
  },
  plugins: [],
};
export default config;
