import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ocean: {
          50: "#e6f4ff",
          100: "#b3dfff",
          200: "#80caff",
          300: "#4db5ff",
          400: "#1aa0ff",
          500: "#0088e6",
          600: "#006ab4",
          700: "#004d82",
          800: "#003050",
          900: "#00131f",
        },
      },
      backgroundImage: {
        "glass-gradient":
          "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
