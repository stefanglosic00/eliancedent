import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["ui-serif", "Georgia", "Times New Roman", "serif"],
        sans: ["ui-sans-serif", "system-ui", "Inter", "Arial", "sans-serif"],
      },
      letterSpacing: {
        tighter2: "-0.04em",
        wide2: "0.22em",
      },
      colors: {
        ink: "#0B0B0C",
        fog: "#F7F7F6",
        line: "rgba(10,10,10,0.10)",
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.06)",
        none: "0 0 #0000",
      },
    },
  },
  plugins: [],
} satisfies Config;
