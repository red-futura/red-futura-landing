"use client"

import type React from "react"
import { Inter } from "next/font/google"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import Script from "next/script"
import "./globals.css"
import "./animations.css"
import { ContactModalProvider } from "@/contexts/contact-modal-context"
import { AnimationProvider } from "@/contexts/animation-context"
import Header from "@/components/shared/header"
import Footer from "@/components/shared/footer"
import ContactModal from "@/components/shared/contact-modal"
import SchemaMarkup from "@/components/shared/schema-markup"
import { trackPageView } from "@/services/tags"

const inter = Inter({ subsets: ["latin"] })

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    setMounted(true)
  }, [])

  // Trackear cambios de página
  useEffect(() => {
    if (mounted) {
      let pageName = "HOME"
      if (pathname.includes("/integrantes")) pageName = "INTEGRANTES"
      else if (pathname.includes("/productos")) pageName = "PRODUCTOS"
      else if (pathname.includes("/proveedores")) pageName = "PROVEEDORES"

      // Delay para asegurar que GA esté cargado
      setTimeout(() => {
        trackPageView(pageName)
      }, 100)
    }
  }, [pathname, mounted])

  if (!mounted) {
    return null
  }

  return (
    <html lang="es">
      <head>
        {/* Google Analytics */}
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-2XJHH8J5QG" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-2XJHH8J5QG');
          `}
        </Script>

        <link rel="icon" href="/favicon.png" sizes="any" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={`https://www.red-futura.com${pathname}`} />
        <SchemaMarkup />
      </head>
      <body className={`${inter.className} antialiased`}>
        <ContactModalProvider>
          <AnimationProvider>
            <div className="flex flex-col min-h-screen">
              <Header />
              <main className="flex-grow">{children}</main>
              <Footer />
            </div>
            <ContactModal />
          </AnimationProvider>
        </ContactModalProvider>
      </body>
    </html>
  )
}
