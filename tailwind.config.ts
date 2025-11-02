import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./pages/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        night: "#020617",
        shadow: "#0f172a",
        monarchBlue: "#1d4ed8",
        monarchPink: "#ec4899"
      },
      fontFamily: {
        display: ["Oxanium", "Segoe UI", "sans-serif"]
      },
      boxShadow: {
        aura: "0 0 45px rgba(29, 78, 216, 0.35)",
        beru: "0 0 35px rgba(236, 72, 153, 0.35)"
      }
    }
  },
  plugins: []
};

export default config;
