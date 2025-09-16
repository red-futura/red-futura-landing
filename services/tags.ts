import { getComerciosCountSync } from "@/services/location-service"

// Google Analytics Configuration
export const GA_TRACKING_ID = "G-T1NCG7GV9B"

// Google Tag Manager Configuration
export const GTM_TRACKING_ID = "GT-WF6W5LR"

// Google Ads Configuration
export const GOOGLE_ADS_ID = "AW-11485439666"

// Google Ads Form Submission Conversion
export function trackFormSubmissionConversion() {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", "conversion", {
      send_to: "AW-11485439666/zQpFCNm3kdgaELLN1-Qq",
      value: 1.0,
      currency: "ARS",
    })
  }
  console.log("Form submission conversion tracked")
}

// Event Tracking Functions
declare global {
  interface Window {
    gtag: (...args: any[]) => void
    dataLayer: any[]
  }
}

// Initialize Google Analytics
export function initializeGA() {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("config", GA_TRACKING_ID)
  }
}

// Initialize Google Ads
export function initializeGoogleAds() {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("config", GOOGLE_ADS_ID)
  }
}

// Initialize all tracking services
export function initializeAllTracking() {
  initializeGA()
  initializeGoogleAds()
}

// Track page views
export function trackPageView(url: string) {
  if (typeof window !== "undefined" && window.gtag) {
    setTimeout(() => {
      window.gtag("config", GA_TRACKING_ID, {
        page_path: url,
      })
    }, 100)
  }
}

// CTA Contact Form Events
export function trackCTAContactForm(page: string, element: string) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", "CTA_CONTACT_FORM", {
      page: page,
      element: element,
      event_category: "engagement",
      event_label: `${page}_${element}`,
    })
  }
  console.log("Event tracked: CTA_CONTACT_FORM", { page, element })
}

// Header Navigation Events
export function trackHeaderNavigation(navigationItem: string) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", "HEADER_NAVIGATION", {
      navigation_item: navigationItem,
      event_category: "navigation",
      event_label: navigationItem,
    })
  }
  console.log("Event tracked: HEADER_NAVIGATION", { navigationItem })
}

// Form Events
export function trackFormStart(formType: string, page: string) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", "FORM_START", {
      form_type: formType,
      page: page,
      event_category: "form",
      event_label: `${formType}_${page}`,
    })
  }
  console.log("Event tracked: FORM_START", { formType, page })
}

export function trackFormSubmitted(formType: string, page: string) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", "FORM_SUBMITTED", {
      form_type: formType,
      page: page,
      event_category: "form",
      event_label: `${formType}_${page}`,
    })
  }
  console.log("Event tracked: FORM_SUBMITTED", { formType, page })
}

export function trackFormSubmittedSuccess(formType: string, page: string) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", "FORM_SUBMITTED_SUCCESS", {
      form_type: formType,
      page: page,
      event_category: "form",
      event_label: `${formType}_${page}_success`,
    })
  }
  console.log("Event tracked: FORM_SUBMITTED_SUCCESS", { formType, page })
}

export function trackFormSubmittedError(formType: string, page: string, errorMessage: string) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", "FORM_SUBMITTED_ERROR", {
      form_type: formType,
      page: page,
      error_message: errorMessage,
      event_category: "form",
      event_label: `${formType}_${page}_error`,
    })
  }
  console.log("Event tracked: FORM_SUBMITTED_ERROR", { formType, page, errorMessage })
}

// Product CTA Events
export function trackProductConsult(productName: string, page: string, element: string) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", "CTA_PRODUCT_CONSULT", {
      product_name: productName,
      page: page,
      element: element,
      event_category: "engagement",
      event_label: `${productName}_${page}_${element}`,
    })
  }
  console.log("Event tracked: CTA_PRODUCT_CONSULT", { productName, page, element })
}

// Google Ads Conversion Events
export function trackConversion(conversionLabel: string, value?: number) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", "conversion", {
      send_to: `${GOOGLE_ADS_ID}/${conversionLabel}`,
      value: value,
    })
  }
  console.log("Conversion tracked:", { conversionLabel, value })
}

// Función para generar tags dinámicos con el conteo actual
function getDynamicTags() {
  const count = getComerciosCountSync()
  return {
    title: `Red Futura - Red de Compras | Más de ${count} Comercios Unidos`,
    description: `Únete a más de ${count} comercios en Argentina. Acceso exclusivo a proveedores, mejores precios y compras grupales. ¡Potencia tu negocio con Red Futura!`,
    keywords: `red de compras, comercios argentina, proveedores, ${count} comercios, compras grupales, electrónica, muebles, hogar, importación directa, red futura`,
  }
}

// Page Tags and Metadata
export const PAGE_TAGS = {
  HOME: {
    get title() {
      return getDynamicTags().title
    },
    get description() {
      return getDynamicTags().description
    },
    get keywords() {
      return getDynamicTags().keywords
    },
  },
  INTEGRANTES: {
    get title() {
      const count = getComerciosCountSync()
      return `Nuestros Integrantes - Red Futura | Más de ${count} Comercios en Argentina`
    },
    get description() {
      const count = getComerciosCountSync()
      return `Conoce a los más de ${count} comercios integrantes de Red Futura distribuidos en +20 provincias de Argentina. Encuentra el comercio más cercano a ti.`
    },
    keywords:
      "integrantes red futura, comercios argentina, mapa comercios, ubicaciones, provincias argentina, socios red futura",
  },
  PRODUCTOS: {
    title: "Productos y Categorías - Red Futura | Electrónica, Muebles y Hogar",
    description:
      "Descubre nuestra amplia gama de productos: electrónica, electrodomésticos, muebles, artículos para el hogar y más. Acceso exclusivo a los mejores precios.",
    keywords:
      "productos red futura, electrónica, electrodomésticos, muebles, hogar, tecnología, aires acondicionados, heladeras, televisores",
  },
  PROVEEDORES: {
    title: "Nuestros Proveedores - Red Futura | Marcas Líderes del Mercado",
    description:
      "Trabajamos con los principales proveedores y marcas de Argentina. Acceso directo a fabricantes nacionales e internacionales con los mejores precios.",
    keywords:
      "proveedores red futura, marcas, fabricantes, distribuidores, argentina, importación directa, precios mayoristas",
  },
  NOT_FOUND: {
    title: "Página no encontrada | Red Futura",
    description: "La página que buscas no existe o ha sido movida.",
    keywords: "404, página no encontrada, Red Futura",
  },
} as const
