"use client"

import React from "react"
import "./globals.css"
import "./animations.css"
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
import { Inter } from "next/font/google"

const inter = Inter({ subsets: ["latin"] })

// Componente para manejar la comunicación entre contextos
function ExitIntentHandler() {
  React.useEffect(() => {
    const handleUserInteraction = () => {
      // Buscar el contexto de exit intent y marcar la interacción
      const event = new CustomEvent("markUserInteraction")
      window.dispatchEvent(event)
    }

    window.addEventListener("userInteractedWithCTA", handleUserInteraction)

    return () => {
      window.removeEventListener("userInteractedWithCTA", handleUserInteraction)
    }
  }, [])

  return null
}

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <GoogleAnalytics />
      </head>
      <body className={inter.className}>
        <AnimationProvider>
          <ExitIntentProvider>
            <div data-exit-intent-context>
              <ContactModalProvider>
                <SchemaMarkup />
                <Header />
                <Suspense fallback={<div>Cargando...</div>}>{children}</Suspense>
                <Footer />
                <ContactModal />
                <ExitIntentPopup />
                <ExitIntentHandler />
              </ContactModalProvider>
            </div>
          </ExitIntentProvider>
        </AnimationProvider>
      </body>
    </html>
  )
}
