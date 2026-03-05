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
        background: "var(--background)",
        foreground: "var(--foreground)",
        // L'Imprévu palette — warm bistrot / café ambiance
        "bistro-espresso": "#2C1810",
        "bistro-brown":    "#5C3D2E",
        "bistro-terracotta": "#C4622D",
        "bistro-gold":     "#D4A853",
        "bistro-cream":    "#FAF6F0",
        "bistro-sage":     "#7A8C6E",
        "bistro-sage-light": "#f2f5ef",
        "bistro-charcoal": "#1A1A1A",
      },
      fontFamily: {
        inter:     ["var(--font-inter)", "system-ui", "sans-serif"],
        cormorant: ["var(--font-cormorant)", "Georgia", "serif"],
      },
      keyframes: {
        fadeInUp: {
          "0%":   { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-6px)" },
        },
      },
      animation: {
        fadeInUp: "fadeInUp 0.7s ease-out forwards",
        float:    "float 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
