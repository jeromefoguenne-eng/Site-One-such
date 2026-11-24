import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        onesuch: {
          navy: "#23416D",
          navyDark: "#162A48",
          gold: "#E2A829",
          cream: "#FAF9F6",
          stone: "#EFECE6",
        },
      },
    },
  },
  plugins: [],
};

export default config;
