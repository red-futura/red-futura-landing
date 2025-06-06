"use client"

import type React from "react"
import { ChevronRight } from "lucide-react"
import { useContactModal } from "@/contexts/contact-modal-context"
import { tagsService } from "./tags-service"

class EventsService {
  private static instance: EventsService

  static getInstance(): EventsService {
    if (!EventsService.instance) {
      EventsService.instance = new EventsService()
    }
    return EventsService.instance
  }

  // Método base para trackear eventos
  trackCustomEvent(eventName: string, parameters?: Record<string, any>) {
    if (tagsService.isGoogleAnalyticsLoaded()) {
      window.gtag("event", eventName, {
        event_category: "engagement",
        event_label: eventName,
        ...parameters,
      })
    }
  }

  // Eventos específicos para CTAs
  trackCTAClick(ctaType: string, location: string) {
    this.trackCustomEvent("cta_click", {
      cta_type: ctaType,
      location: location,
      event_category: "cta",
    })
  }

  // Eventos específicos para formularios
  trackFormSubmit(formType: string) {
    this.trackCustomEvent("form_submit", {
      form_type: formType,
      event_category: "form",
    })
  }

  // Eventos específicos para productos
  trackProductClick(productName: string, category: string) {
    this.trackCustomEvent("product_click", {
      product_name: productName,
      product_category: category,
      event_category: "product",
    })
  }

  // Eventos específicos del negocio
  trackContactModalOpen(source: string) {
    this.trackCustomEvent("contact_modal_open", {
      source: source,
      event_category: "modal",
    })
  }

  trackContactModalClose() {
    this.trackCustomEvent("contact_modal_close", {
      event_category: "modal",
    })
  }

  trackPageView(pageName: string) {
    this.trackCustomEvent("page_view", {
      page_name: pageName,
      event_category: "navigation",
    })
  }

  trackProductCategoryClick(categoryName: string) {
    this.trackCustomEvent("product_category_click", {
      category_name: categoryName,
      event_category: "product",
    })
  }

  trackProviderClick(providerName: string) {
    this.trackCustomEvent("provider_click", {
      provider_name: providerName,
      event_category: "provider",
    })
  }

  // Nuevo: Hook integrado
  useTracking() {
    return {
      trackEvent: this.trackCustomEvent.bind(this),
      trackCTA: this.trackCTAClick.bind(this),
      trackForm: this.trackFormSubmit.bind(this),
      trackProduct: this.trackProductClick.bind(this),
      isReady: tagsService.isGoogleAnalyticsLoaded(),
    }
  }

  // Nuevo: Tracking con callback
  async trackWithCallback(
    eventType: string,
    eventData?: Record<string, any>,
    onSuccess?: () => void,
    onError?: (error: any) => void,
  ) {
    try {
      await this.trackCustomEvent(eventType, eventData)
      onSuccess?.()
    } catch (error) {
      console.error("Tracking failed:", error)
      onError?.(error)
    }
  }
}

export const eventsService = new EventsService()

// Hook que usa el service
export const useAnalytics = () => eventsService.useTracking()

// Componente CTA Button reutilizable
interface TrackedCTAButtonProps {
  children: React.ReactNode
  ctaType: string
  location: string
  className?: string
}

export const TrackedCTAButton = ({ children, ctaType, location, className = "" }: TrackedCTAButtonProps) => {
  const { openModal } = useContactModal()

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    eventsService.trackCTAClick(ctaType, location)
    eventsService.trackContactModalOpen(`${ctaType}_${location}`)
    openModal()
  }

  return (
    <div className="text-center">
      <button onClick={handleClick} className={`${className} inline-flex items-center justify-center gap-2 group`}>
        {children}
        <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1 sm:hidden" />
      </button>
    </div>
  )
}

// Componente CTA específico para Home
interface TrackedHomeCTAProps {
  children: React.ReactNode
  className?: string
}

export const TrackedHomeCTA = ({ children, className = "" }: TrackedHomeCTAProps) => {
  const { openModal } = useContactModal()

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    eventsService.trackCTAClick("home_section", "home_page")
    eventsService.trackContactModalOpen("home_section_home_page")
    openModal()
  }

  return (
    <a href="#" onClick={handleClick} className={`${className} flex items-center justify-center gap-2 group`}>
      {children}
      <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1 block" />
    </a>
  )
}
