"use client"

import type React from "react"
import { useEffect } from "react"
import { Inter } from "next/font/google"
import Script from "next/script"
import { usePathname } from "next/navigation"
import { ContactModalProvider } from "@/contexts/contact-modal-context"
import { AnimationProvider } from "@/contexts/animation-context"
import Header from "@/components/shared/header"
import Footer from "@/components/shared/footer"
import ContactModal from "@/components/shared/contact-modal"
import SchemaMarkup from "@/components/shared/schema-markup"
import { GOOGLE_ANALYTICS_ID, trackPageView } from "@/services/tags"
import "./globals.css"
import "./animations.css"

const inter = Inter({ subsets: ["latin"] })

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  useEffect(() => {
    // Track page view when pathname changes
    const timer = setTimeout(() => {
      trackPageView(pathname)
    }, 100)

    return () => clearTimeout(timer)
  }, [pathname])

  return (
    <html lang="es" className={inter.className}>
      <head>
        {/* Google Analytics */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ANALYTICS_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GOOGLE_ANALYTICS_ID}');
          `}
        </Script>
      </head>
      <body className="min-h-screen bg-background font-sans antialiased">
        <ContactModalProvider>
          <AnimationProvider>
            <div className="flex flex-col min-h-screen">
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
              <ContactModal />
            </div>
            <SchemaMarkup />
          </AnimationProvider>
        </ContactModalProvider>
      </body>
    </html>
  )
}
