import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#09090B",
        acid: "#A3E635",
      },
    },
  },
  plugins: [],
};

export default config;
