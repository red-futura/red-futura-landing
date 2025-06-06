"use client"

import Script from "next/script"
import type React from "react"

class TagsService {
  private static instance: TagsService
  private trackingId = "G-2XJHH8J5QG"
  private isLoaded = false

  static getInstance(): TagsService {
    if (!TagsService.instance) {
      TagsService.instance = new TagsService()
    }
    return TagsService.instance
  }

  getTrackingId(): string {
    return this.trackingId
  }

  isGoogleAnalyticsLoaded(): boolean {
    if (typeof window === "undefined") return false
    return this.isLoaded && !!window.gtag
  }

  private handleLoad = () => {
    this.isLoaded = true
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("config", this.trackingId, {
        page_title: document.title,
        page_location: window.location.href,
      })
    }
  }

  // Componente Provider para cargar Google Analytics
  GoogleAnalyticsProvider = ({ children }: { children: React.ReactNode }) => {
    return (
      <>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${this.trackingId}`}
          strategy="afterInteractive"
          onLoad={this.handleLoad}
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${this.trackingId}');
          `}
        </Script>
        {children}
      </>
    )
  }
}

// Declarar gtag como función global
declare global {
  interface Window {
    gtag: (command: string, targetId: string, config?: any) => void
  }
}

export const tagsService = TagsService.getInstance()
export const { GoogleAnalyticsProvider } = tagsService
