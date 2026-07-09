import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17202a",
        paper: "#f7f8fb",
        line: "#d8dee8",
        brand: {
          50: "#eef8ff",
          100: "#d8efff",
          600: "#0669b2",
          700: "#075a95",
          900: "#103b5d",
        },
        accent: {
          100: "#ffe8c7",
          500: "#f59e0b",
          700: "#b45309",
        },
        success: "#0f766e",
        danger: "#b42318",
      },
      boxShadow: {
        card: "0 1px 2px rgba(16, 24, 40, 0.08), 0 8px 24px rgba(16, 24, 40, 0.06)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
