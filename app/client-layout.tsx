"use client"

import type React from "react"
import "./globals.css"
import { GoogleAnalyticsProvider } from "@/services/tags-service"
import { ContactModalProvider } from "@/contexts/contact-modal-context"
import { AnimationProvider } from "@/contexts/animation-context"
import Header from "@/components/shared/header"
import Footer from "@/components/shared/footer"
import ContactModal from "@/components/shared/contact-modal"

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <GoogleAnalyticsProvider>
          <ContactModalProvider>
            <AnimationProvider>
              <Header />
              <main>{children}</main>
              <Footer />
              <ContactModal />
            </AnimationProvider>
          </ContactModalProvider>
        </GoogleAnalyticsProvider>
      </body>
    </html>
  )
}
