import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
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
      fontFamily: {
        heading: ["Lora", "serif"],
        body: ["DM Sans", "sans-serif"],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
        // App-specific
        "warm-offwhite": "hsl(var(--warm-offwhite))",
        "light-sand": "hsl(var(--light-sand))",
        "warm-brown": "hsl(var(--warm-brown))",
        "deep-brown": "hsl(var(--deep-brown))",
        golden: "hsl(var(--golden))",
        "golden-light": "hsl(var(--golden-light))",
        "golden-muted": "hsl(var(--golden-muted))",
        "text-input-bg": "hsl(var(--text-input-bg))",
        "text-input-border": "hsl(var(--text-input-border))",
        "banner-bg": "hsl(var(--banner-bg))",
        "banner-text": "hsl(var(--banner-text))",
        "banner-subtitle": "hsl(var(--banner-subtitle))",
        "card-warm": "hsl(var(--card-warm))",
        "card-warm-border": "hsl(var(--card-warm-border))",
        "brown-dark-bg": "hsl(var(--brown-dark-bg))",
        "brown-dark-card": "hsl(var(--brown-dark-card))",
        "brown-dark-border": "hsl(var(--brown-dark-border))",
        "brown-dark-accent": "hsl(var(--brown-dark-accent))",
        "brown-dark-text": "hsl(var(--brown-dark-text))",
        "brown-dark-muted": "hsl(var(--brown-dark-muted))",
        "cta-light-bg": "hsl(var(--cta-light-bg))",
        "cta-light-text": "hsl(var(--cta-light-text))",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
