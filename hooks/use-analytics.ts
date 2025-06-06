"use client"

import { useCallback } from "react"
import { eventsService } from "@/services/events-service"
import { tagsService } from "@/services/tags-service"

export function useAnalytics() {
  // Hook que combina tracking con estado local útil
  const trackWithFeedback = useCallback(async (eventType: string, eventData?: Record<string, any>) => {
    try {
      await eventsService.trackCustomEvent(eventType, eventData)
      return { success: true }
    } catch (error) {
      console.error("Analytics tracking failed:", error)
      return { success: false, error }
    }
  }, [])

  const trackCTAWithDelay = useCallback((ctaType: string, location: string, delay = 0) => {
    setTimeout(() => {
      eventsService.trackCTAClick(ctaType, location)
    }, delay)
  }, [])

  const trackCTAClick = (ctaType: string, location: string, additionalData?: Record<string, any>) => {
    if (typeof window !== "undefined") {
      eventsService.trackCTAClick(ctaType, location, additionalData)
    }
  }

  const trackEvent = (eventName: string, parameters?: Record<string, any>) => {
    if (typeof window !== "undefined") {
      eventsService.trackEvent(eventName, parameters)
    }
  }

  const trackFormSubmit = (formType: string, additionalData?: Record<string, any>) => {
    if (typeof window !== "undefined") {
      eventsService.trackFormSubmit(formType, additionalData)
    }
  }

  const trackPageView = (pageName: string, additionalData?: Record<string, any>) => {
    if (typeof window !== "undefined") {
      eventsService.trackPageView(pageName, additionalData)
    }
  }

  return {
    // Métodos con valor agregado
    trackWithFeedback,
    trackCTAWithDelay,
    trackCTAClick,
    trackEvent,
    trackFormSubmit,
    trackPageView,

    // Acceso directo a servicios (para casos simples)
    events: eventsService,
    tags: tagsService,

    // Estado útil
    isReady: typeof window !== "undefined" ? tagsService.isGoogleAnalyticsLoaded() : false,
  }
}
