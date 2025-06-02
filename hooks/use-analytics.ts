"use client"

import { useCallback } from "react"

// Declarar gtag como función global
declare global {
  interface Window {
    gtag: (command: string, targetId: string, config?: any) => void
  }
}

export const useAnalytics = () => {
  const trackEvent = useCallback((eventName: string, parameters?: Record<string, any>) => {
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("event", eventName, {
        event_category: "engagement",
        event_label: eventName,
        ...parameters,
      })
    }
  }, [])

  // Eventos específicos para CTAs
  const trackCTAClick = useCallback(
    (ctaType: string, location: string) => {
      trackEvent("cta_click", {
        cta_type: ctaType,
        location: location,
        event_category: "cta",
      })
    },
    [trackEvent],
  )

  // Eventos específicos para formularios
  const trackFormSubmit = useCallback(
    (formType: string) => {
      trackEvent("form_submit", {
        form_type: formType,
        event_category: "form",
      })
    },
    [trackEvent],
  )

  // Eventos específicos para productos
  const trackProductClick = useCallback(
    (productName: string, category: string) => {
      trackEvent("product_click", {
        product_name: productName,
        product_category: category,
        event_category: "product",
      })
    },
    [trackEvent],
  )

  return {
    trackEvent,
    trackCTAClick,
    trackFormSubmit,
    trackProductClick,
  }
}
