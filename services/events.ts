"use client"

// Agregar el import de la nueva función al inicio del archivo:
import { trackFormSubmissionConversion } from "./tags"

// Definición centralizada de todos los eventos de tracking
export const EVENTS = {
  // Eventos de CTA
  CTA_CONTACT_FORM: "cta_contact_form",
  CTA_PRODUCT_CONSULT: "cta_product_consult",

  // Eventos de navegación en header
  HEADER_NAVIGATION: "header_navigation",
  // Eventos de navegación en hero
  HERO_NAVIGATION: "hero_navigation",

  // Eventos de formularios
  FORM_START: "form_start", // Unificado a un solo evento
  FORM_SUBMITTED: "form_submitted",
  FORM_SUBMITTED_SUCCESS: "form_submitted_success",
  FORM_SUBMITTED_ERROR: "form_submitted_error",

  // Eventos de productos
  PRODUCT_CLICK: "product_click",
  PRODUCT_VIEW: "product_view",

  // Eventos de interacción
  MODAL_OPEN: "modal_open",
  MODAL_CLOSE: "modal_close",
  DROPDOWN_OPEN: "dropdown_open",

  VIDEO_PLAY: "video_play",
} as const

// Tipos para los parámetros de eventos
export interface EventParams {
  event_category?: string
  event_label?: string
  page?: string
  element?: string
  cta_type?: string
  location?: string
  form_type?: string
  product_name?: string
  product_category?: string
  page_title?: string
  section_name?: string
  error_message?: string
  navigation_item?: string
  [key: string]: any
}

// Función principal para trackear eventos
export const trackEvent = (eventName: string, parameters?: EventParams) => {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", eventName, {
      event_category: "engagement",
      event_label: eventName,
      ...parameters,
    })
  }

  // Log para debugging
  console.log("📊 Event tracked:", eventName, parameters)
}

// 1. CTAs que llevan al formulario de contacto
export const trackCTAContactForm = (page: string, element: string, additionalParams?: EventParams) => {
  trackEvent(EVENTS.CTA_CONTACT_FORM, {
    event_category: "cta",
    page: page,
    element: element,
    ...additionalParams,
  })
}

// 2. Navegación en el header
export const trackHeaderNavigation = (navigationItem: string, additionalParams?: EventParams) => {
  trackEvent(EVENTS.HEADER_NAVIGATION, {
    event_category: "navigation",
    navigation_item: navigationItem,
    ...additionalParams,
  })
}

// Navegación desde el hero (CTAs secundarios)
export const trackHeroNavigation = (navigationItem: string, additionalParams?: EventParams) => {
  trackEvent(EVENTS.HERO_NAVIGATION, {
    event_category: "navigation",
    navigation_item: navigationItem,
    ...additionalParams,
  })
}

export const trackVideoPlay = (videoLocation: string, additionalParams?: EventParams) => {
  trackEvent(EVENTS.VIDEO_PLAY, {
    event_category: "video",
    event_label: "video_play",
    location: videoLocation,
    ...additionalParams,
  })
}

// 3. Eventos de formulario
export const trackFormStart = (formType: string, page: string, additionalParams?: EventParams) => {
  trackEvent(EVENTS.FORM_START, {
    event_category: "form",
    form_type: formType,
    page: page,
    ...additionalParams,
  })
}

export const trackFormSubmitted = (formType: string, page: string, additionalParams?: EventParams) => {
  trackEvent(EVENTS.FORM_SUBMITTED, {
    event_category: "form",
    form_type: formType,
    page: page,
    ...additionalParams,
  })

  // Disparar conversión de Google Ads
  trackFormSubmissionConversion()

  if (typeof window !== "undefined" && window.fbq) {
    window.fbq("trackCustom", "form_submitted")
  }
}

export const trackFormSuccess = (formType: string, page: string, additionalParams?: EventParams) => {
  trackEvent(EVENTS.FORM_SUBMITTED_SUCCESS, {
    event_category: "form",
    form_type: formType,
    page: page,
    ...additionalParams,
  })
}

export const trackFormError = (
  formType: string,
  page: string,
  errorMessage: string,
  additionalParams?: EventParams,
) => {
  trackEvent(EVENTS.FORM_SUBMITTED_ERROR, {
    event_category: "form",
    form_type: formType,
    page: page,
    error_message: errorMessage,
    ...additionalParams,
  })
}

// CTAs de productos
export const trackProductConsult = (
  productName: string,
  page: string,
  section: string,
  additionalParams?: EventParams,
) => {
  trackEvent(EVENTS.CTA_PRODUCT_CONSULT, {
    event_category: "product",
    product_name: productName,
    page: page,
    element: section,
    ...additionalParams,
  })
}

// Función para trackear page views
export const trackPageView = (pageTitle: string, additionalParams?: EventParams) => {
  trackEvent("page_view", {
    page_title: pageTitle,
    event_category: "navigation",
    ...additionalParams,
  })
}

// Funciones legacy para compatibilidad (las iremos eliminando gradualmente)
export const trackCTAClick = (ctaType: string, location: string, additionalParams?: EventParams) => {
  // Mapear a la nueva estructura
  const page = getCurrentPage()
  trackCTAContactForm(page, `${ctaType}_${location}`, additionalParams)
}

export const trackProductClick = (productName: string, category: string, additionalParams?: EventParams) => {
  const page = getCurrentPage()
  trackProductConsult(productName, page, category, additionalParams)
}

// Función auxiliar para obtener la página actual
const getCurrentPage = (): string => {
  if (typeof window === "undefined") return "unknown"

  const pathname = window.location.pathname
  if (pathname === "/" || pathname === "/home") return "home"
  if (pathname === "/integrantes") return "integrantes"
  if (pathname === "/productos") return "productos"
  if (pathname === "/proveedores") return "proveedores"
  return pathname.replace("/", "") || "unknown"
}

// Declarar gtag como función global
declare global {
  interface Window {
    gtag: (command: string, targetId: string, config?: any) => void
    fbq: (command: string, eventName: string, parameters?: any) => void
  }
}
