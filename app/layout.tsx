import type React from "react"
import "./globals.css"
import "./animations.css"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import Header from "@/components/shared/header"
import Footer from "@/components/shared/footer"
import { ContactModalProvider } from "@/contexts/contact-modal-context"
import { ExitIntentProvider } from "@/contexts/exit-intent-context"
import ContactModal from "@/components/shared/contact-modal"
import ExitIntentPopup from "@/components/shared/exit-intent-popup"
import SchemaMarkup from "@/components/shared/schema-markup"
import { AnimationProvider } from "@/contexts/animation-context"
import GoogleAnalytics from "@/components/shared/google-analytics"
import { Suspense } from "react"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Red Futura - Red de Compras para Comercios de Artículos para el Hogar",
  description:
    "Red Futura es una red de compras que une a más de 140 comercios de artículos para el hogar en Argentina, ofreciendo mejores precios y condiciones comerciales.",
  keywords:
    "red de compras, artículos para el hogar, electrodomésticos, muebles, tecnología, mayorista, proveedores, Argentina",
    generator: 'v0.dev'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <GoogleAnalytics />
      </head>
      <body className={inter.className}>
        <AnimationProvider>
          <ContactModalProvider>
            <ExitIntentProvider>
              <SchemaMarkup />
              <Header />
              <Suspense fallback={<div>Cargando...</div>}>{children}</Suspense>
              <Footer />
              <ContactModal />
              <ExitIntentPopup />
            </ExitIntentProvider>
          </ContactModalProvider>
        </AnimationProvider>
      </body>
    </html>
  )
}
