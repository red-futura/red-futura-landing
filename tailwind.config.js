/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)"],
        sans: ["Inter", "sans-serif"],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "#f8f9fa",
        foreground: "#333333",
        primary: {
          DEFAULT: "#0b2b3f",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "#c92a2a",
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
        redfutura: {
          // Colores principales
          blue: "#0A2A3F",
          "blue-dark": "#0B2B3F",
          red: "#C92A2A",
          "red-dark": "#8B1E1E",
          "red-bright": "#FF3B3F",
          pearl: "#F4EDED",
          black: "#000000",
          gray: "#575756",

          // Colores secundarios
          "blue-light": "#4B6F8F",
          "blue-bright": "#1687E2",
          "orange-dark": "#B5531B",
          "orange-light": "#FFCBA4",
          "orange-bright": "#FF7F00",
          "purple-dark": "#5A2A82",
          "purple-light": "#C6A3D8",
          "purple-bright": "#A259FF",
          "green-dark": "#287255",
          "green-light": "#B8EAD8",
          "green-bright": "#27D07F",
          "yellow-dark": "#C89C1D",
          "yellow-light": "#FFF3CC",
          "yellow-bright": "#FFD700",
        },
        "red-futura": "#E30613",
        "red-futura-dark": "#B8050F",
        "red-futura-light": "#FF3B47",
        "gray-futura": "#F5F5F5",
        "dark-futura": "#333333",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        none: "0",
        sm: "0.125rem",
        DEFAULT: "0.25rem",
        md: "0.375rem",
        lg: "0.5rem",
        xl: "0.75rem",
        "2xl": "1rem",
        "3xl": "1.5rem",
        full: "9999px",
      },
      spacing: {
        header: "80px", // Altura del header
        "content-mobile": "40px", // Margen lateral en móvil
        "content-tablet": "80px", // Margen lateral en tablet
        "content-desktop": "88px", // Margen lateral en desktop
        "section-y": "96px", // Margen vertical entre secciones (desktop)
        "section-y-sm": "64px", // Margen vertical entre secciones (móvil)
        categories: "56px",
        "scroll-padding": "160px",
        "scroll-margin": "136px",
      },
      fontSize: {
        // Tamaños de tipografía actualizados
        xs: "0.75rem", // 12px
        sm: "0.875rem", // 14px
        base: "1rem", // 16px
        lg: "1.125rem", // 18px
        xl: "1.25rem", // 20px
        "2xl": "1.5rem", // 24px
        "3xl": "1.875rem", // 30px
        "4xl": "2.25rem", // 36px
        "5xl": "3rem", // 48px
        "6xl": "3.75rem", // 60px

        // Tamaños específicos para hero y secciones
        hero: [
          "2.25rem", // 36px en móvil
          {
            lineHeight: "1.25",
            fontWeight: "700",
            letterSpacing: "-0.01em",
          },
        ],
        "hero-md": [
          "3rem", // 48px en tablet
          {
            lineHeight: "1.25",
            fontWeight: "700",
            letterSpacing: "-0.01em",
          },
        ],
        "hero-lg": [
          "3.75rem", // 60px en desktop
          {
            lineHeight: "1.25",
            fontWeight: "700",
            letterSpacing: "-0.01em",
          },
        ],
        section: [
          "1.875rem", // 30px en móvil
          {
            lineHeight: "1.25",
            fontWeight: "700",
            letterSpacing: "-0.01em",
          },
        ],
        "section-md": [
          "2.25rem", // 36px en tablet/desktop
          {
            lineHeight: "1.25",
            fontWeight: "700",
            letterSpacing: "-0.01em",
          },
        ],
      },
      backgroundImage: {
        "hero-pattern": "url('/hero-optimized.jpg')",
        "gradient-home":
          "linear-gradient(to bottom, #f9fafb 0%, #f3f4f6 20%, #e5e7eb 40%, #d1d5db 60%, #e5e7eb 80%, #f9fafb 100%)",
      },
      padding: {
        "section-y": "3rem",
        "section-y-sm": "2rem",
        "content-sm": "1.5rem",
        "content-md": "2.5rem",
        "content-lg": "5.5rem",
        "content-mobile": "40px",
        "content-tablet": "80px",
        "content-desktop": "88px",
      },
      maxWidth: {
        content: "1400px", // Ancho máximo del contenido
      },
      lineHeight: {
        tight: "1.25",
        normal: "1.5",
      },
      screens: {
        xs: "480px",
        // Los demás breakpoints ya están definidos por defecto en Tailwind
      },
    },
  },
  safelist: [
    "rounded",
    "rounded-md",
    "rounded-lg",
    "rounded-xl",
    "rounded-2xl",
    "rounded-3xl",
    "rounded-full",
    "!rounded",
    "!rounded-md",
    "!rounded-lg",
    "!rounded-xl",
    "!rounded-2xl",
    "!rounded-3xl",
    "!rounded-full",
  ],
  plugins: [require("tailwindcss-animate")],
  plugins: [],
}
