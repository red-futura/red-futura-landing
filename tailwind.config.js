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
      colors: {
        redfutura: {
          // Colores originales
          blue: "#0A2A3F", // Mantenemos el azul original
          red: "#C92A2A", // Mantenemos el rojo original
          pearl: "#F4EDED", // Blanco perla original
          black: "#000000", // Negro original
          gray: "#575756", // Gris original

          // Nuevos colores de la paleta expandida
          "blue-dark": "#0B2B3F", // Azul oscuro original
          "blue-light": "#4B6F8F", // Azul claro
          "blue-bright": "#1687E2", // Azul brillante

          "red-dark": "#8B1E1E", // Rojo oscuro
          "red-bright": "#FF3B3F", // Rojo brillante

          "orange-dark": "#B5531B", // Naranja oscuro
          "orange-light": "#FFCBA4", // Naranja claro
          "orange-bright": "#FF7F00", // Naranja brillante

          "purple-dark": "#5A2A82", // Violeta oscuro
          "purple-light": "#C6A3D8", // Violeta claro
          "purple-bright": "#A259FF", // Violeta brillante

          "green-dark": "#287255", // Verde oscuro
          "green-light": "#B8EAD8", // Verde claro
          "green-bright": "#27D07F", // Verde brillante

          "yellow-dark": "#C89C1D", // Amarillo oscuro
          "yellow-light": "#FFF3CC", // Amarillo claro
          "yellow-bright": "#FFD700", // Amarillo brillante
        },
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
      },
      backgroundImage: {
        "hero-pattern": "url('/hero-optimized.jpg')",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
