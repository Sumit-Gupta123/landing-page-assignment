// tailwind.config.ts
import type { Config } from "tailwindcss"
const { fontFamily } = require("tailwindcss/defaultTheme")

const config = {
  darkMode: "class",
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
	],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      // Adding project specific fonts
      fontFamily: {
        sans: ["var(--font-inter)", ...fontFamily.sans], // Default body font
        heading: ["var(--font-roboto-condensed)", ...fontFamily.sans], // Heading font
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        // Adding project specific colors
        brand: {
          blue: {
            primary: "#1959AC", // For links/text
            secondary: "#0546D2", // For buttons active states
          },
          text: "#222222", // Main typography color
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        // ... rest of shadcn default colors
      },
      // ... rest of shadcn config
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config

export default config