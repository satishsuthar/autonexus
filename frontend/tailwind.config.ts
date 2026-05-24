import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        navy: "#191B22",
        graphite: "#424753",
        pearl: "#FFFFFF",
        electric: "#4285F4",
        cobalt: "#2771DF",
        silver: "#F1F3F4",
        signal: "#34A853",
        amber: "#FBBC05",
        danger: "#EA4335",
        sidebar: "#F8F9FA",
        panel: "#FFFFFF",
        muted: "#F8F9FA",
        "surface-container": "#ECEDF7"
      },
      boxShadow: {
        panel: "none",
        system: "0px 2px 4px rgba(0, 0, 0, 0.05)"
      },
      borderRadius: {
        sm: "0.25rem",
        DEFAULT: "0.5rem",
        md: "0.5rem",
        lg: "1rem",
        xl: "1.5rem"
      },
      fontFamily: {
        sans: ["Inter", "Segoe UI", "ui-sans-serif", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: [require("tailwindcss-animate")]
} satisfies Config;
