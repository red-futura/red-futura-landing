import { trackEvent } from "./tags"

// Utility function to get current page
function getCurrentPage(): string {
  if (typeof window === "undefined") return "unknown"

  const path = window.location.pathname
  if (path === "/") return "home"
  if (path.startsWith("/integrantes")) return "integrantes"
  if (path.startsWith("/productos")) return "productos"
  if (path.startsWith("/proveedores")) return "proveedores"
  return path.replace("/", "") || "unknown"
}

// CTA Events
export function trackCTAContactForm(page: string, element: string) {
  trackEvent("CTA_CONTACT_FORM", {
    event_category: "cta",
    event_label: "contact_form",
    page,
    element,
  })
}

export function trackProductConsult(productName: string, page: string, element: string) {
  trackEvent("CTA_PRODUCT_CONSULT", {
    event_category: "cta",
    event_label: "product_consult",
    product_name: productName,
    page,
    element,
  })
}

// Header Navigation Events
export function trackHeaderNavigation(navigationItem: string) {
  trackEvent("HEADER_NAVIGATION", {
    event_category: "navigation",
    event_label: "header",
    navigation_item: navigationItem,
  })
}

// Form Events
export function trackFormStart(formType: string, page: string) {
  trackEvent("FORM_START", {
    event_category: "form",
    event_label: "form_start",
    form_type: formType,
    page,
  })
}

export function trackFormSubmitted(formType: string, page: string) {
  trackEvent("FORM_SUBMITTED", {
    event_category: "form",
    event_label: "form_submitted",
    form_type: formType,
    page,
  })
}

export function trackFormSubmittedSuccess(formType: string, page: string) {
  trackEvent("FORM_SUBMITTED_SUCCESS", {
    event_category: "form",
    event_label: "form_submitted_success",
    form_type: formType,
    page,
  })
}

export function trackFormSubmittedError(formType: string, page: string, errorMessage: string) {
  trackEvent("FORM_SUBMITTED_ERROR", {
    event_category: "form",
    event_label: "form_submitted_error",
    form_type: formType,
    page,
    error_message: errorMessage,
  })
}
