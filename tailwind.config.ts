import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          DEFAULT: "#0F1E28",
          card: "#1B2A36",
        },
        primary: "#16A34A",
        danger: "#E53935",
        glass: "rgba(255,255,255,0.08)",
      },
      fontFamily: {
        figtree: ["var(--font-figtree)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(22, 163, 74, 0.35)",
        "glow-lg": "0 0 60px -15px rgba(22, 163, 74, 0.4)",
        "glow-red": "0 0 40px -10px rgba(229, 57, 53, 0.3)",
        "glow-soft": "0 0 80px -20px rgba(22, 163, 74, 0.2)",
        "card-hover": "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "hero-glow": "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(22, 163, 74, 0.15), transparent)",
      },
      borderRadius: {
        DEFAULT: "4px",
      },
      keyframes: {
        "testimonial-scroll": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "testimonial-scroll": "testimonial-scroll 30s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
