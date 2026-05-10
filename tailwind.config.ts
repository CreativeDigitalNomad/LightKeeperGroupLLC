import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep night sea — primary surfaces
        ink: {
          950: "#050b18",
          900: "#0a1628",
          800: "#0f1d34",
          700: "#16273f",
          600: "#1f3252",
          500: "#2a4068",
        },
        // Lighthouse beam — accent / interactive
        beam: {
          50: "#fff8e1",
          100: "#ffe9a8",
          200: "#fcd57b",
          300: "#f5b84d",
          400: "#ec9a2b",
          500: "#d97706",
          600: "#b45309",
          700: "#7c3a06",
        },
        // Cream paper — body copy on dark
        sand: {
          50: "#faf6ec",
          100: "#f1ebd9",
          200: "#dccfa8",
          300: "#b8a878",
          400: "#8a7c54",
        },
        // Sunset orange — primary CTAs
        sunset: {
          50: "#fff4ed",
          100: "#ffe5d3",
          200: "#fec7a6",
          300: "#fda06d",
          400: "#fb7332",
          500: "#f97316",
          600: "#ea580c",
          700: "#c2410c",
          800: "#9a3412",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        wider2: "0.18em",
        widest2: "0.32em",
      },
      keyframes: {
        beamPulse: {
          "0%, 100%": { opacity: "0.55", transform: "scale(1)" },
          "50%": { opacity: "0.85", transform: "scale(1.04)" },
        },
        rise: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fade: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        glint: {
          "0%, 100%": { opacity: "0.35" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        beamPulse: "beamPulse 6s ease-in-out infinite",
        rise: "rise 0.7s ease-out both",
        fade: "fade 0.9s ease-out both",
        glint: "glint 3.2s ease-in-out infinite",
      },
      backgroundImage: {
        "ink-grad":
          "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(217,119,6,0.10), transparent 60%), linear-gradient(180deg, #0a1628 0%, #050b18 100%)",
        "beam-grad":
          "radial-gradient(circle at 50% 35%, rgba(245,184,77,0.45) 0%, rgba(245,184,77,0.18) 25%, rgba(245,184,77,0) 60%)",
        // Sunset hero: dim overlay + warm sunset gradient as fallback when /public/hero.jpg is absent.
        "hero-sunset":
          "linear-gradient(180deg, rgba(8,15,28,0.30) 0%, rgba(8,15,28,0.45) 55%, rgba(8,15,28,0.85) 100%), linear-gradient(180deg, #1d1208 0%, #4a2716 18%, #b1532a 42%, #e08646 58%, #6e4426 78%, #1a1108 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
