"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Inter } from "next/font/google"
import { usePathname } from "next/navigation"
import { AnimationProvider } from "@/contexts/animation-context"
import { ContactModalProvider } from "@/contexts/contact-modal-context"
import { ExitIntentProvider } from "@/contexts/exit-intent-context"
import Header from "@/components/shared/header"
import Footer from "@/components/shared/footer"
import ExitIntentPopup from "@/components/shared/exit-intent-popup"
import ContactModal from "@/components/shared/contact-modal"
import GoogleAnalytics from "@/components/shared/google-analytics"
import SchemaMarkup from "@/components/shared/schema-markup"
import "./globals.css"
import "./animations.css"

const inter = Inter({ subsets: ["latin"] })

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <html lang="es">
      <head>
        <link rel="icon" href="/favicon.png" sizes="any" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={`https://www.red-futura.com${pathname}`} />
        <SchemaMarkup />
      </head>
      <body className={`${inter.className} antialiased`}>
        <AnimationProvider>
          <ContactModalProvider>
            <ExitIntentProvider>
              <div className="flex flex-col min-h-screen">
                <Header />
                <main className="flex-grow">{children}</main>
                <Footer />
              </div>
              <ExitIntentPopup />
              <ContactModal />
            </ExitIntentProvider>
          </ContactModalProvider>
        </AnimationProvider>
        <GoogleAnalytics />
      </body>
    </html>
  )
}
