import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Header from "@/components/shared/header"
import Footer from "@/components/shared/footer"
import { ContactModalProvider } from "@/contexts/contact-modal-context"
import { ExitIntentProvider } from "@/contexts/exit-intent-context"
import ContactModal from "@/components/shared/contact-modal"
import ExitIntentPopup from "@/components/shared/exit-intent-popup"
import SchemaMarkup from "@/components/shared/schema-markup"

// Optimizar la carga de la fuente
const inter = Inter({
  subsets: ["latin"],
  display: "swap", // Mejora rendimiento
  preload: true, // Mejora rendimiento
  fallback: ["system-ui", "sans-serif"], // Fallback para mejorar CLS
})

export const metadata: Metadata = {
  title: {
    template: "%s | Red Futura",
    default: "Red Futura | Red de Compras Colaborativa en Argentina",
  },
  description:
    "Red Futura es una red de compras colaborativa para pequeñas y medianas empresas dedicadas a la venta de artículos para el hogar, muebles y tecnología en Argentina.",
  keywords: "red de compras, argentina, artículos para el hogar, muebles, tecnología, pymes",
  icons: {
    icon: [
      {
        url: "/favicon.png",
        type: "image/png",
      },
    ],
  },
  // Nuevos metadatos para mejorar SEO
  metadataBase: new URL("https://www.red-futura.com"),
  alternates: {
    canonical: "/",
    languages: {
      "es-AR": "/",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },
  verification: {
    google: "verificacion-google", // Reemplazar con tu código de verificación real
  },
  authors: [{ name: "Red Futura" }],
  creator: "Red Futura",
  publisher: "Red Futura",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <head>
        <SchemaMarkup />
      </head>
      <body id="top" className={inter.className}>
        <ContactModalProvider>
          <ExitIntentProvider>
            <Header />
            <main>{children}</main>
            <Footer />
            <ContactModal />
            <ExitIntentPopup />
          </ExitIntentProvider>
        </ContactModalProvider>
      </body>
    </html>
  )
}
