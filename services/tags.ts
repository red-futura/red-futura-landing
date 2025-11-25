// Google Analytics Configuration
export const GA_TRACKING_ID = "G-T1NCG7GV9B"

// Google Tag Manager Configuration
export const GTM_TRACKING_ID = "GT-WF6W5LR"

// Google Ads Configuration
export const GOOGLE_ADS_ID = "AW-11485439666"

// Meta Pixel Configuration
export const META_PIXEL_ID = "4179001935720702"

// Page Tags and Metadata
export const PAGE_TAGS = {
  HOME: {
    title: "Red Futura | Grupo de Compras | Argentina",
    description:
      "Red Futura es un grupo de compras de comercio de electrónica, muebles y artículos para el hogar que une a más de 140 comercios en Argentina.",
    keywords: "grupo de compras, electrónica, muebles, hogar, Argentina, Red Futura, comercios, descuentos, mayorista",
  },
  INTEGRANTES: {
    title: "Integrantes | Red Futura | Grupo de Compras | Argentina",
    description:
      "Descubre los más de 140 comercios que integran Red Futura, el grupo de compras líder en electrónica, muebles y artículos para el hogar en Argentina.",
    keywords: "integrantes Red Futura, comercios Argentina, mapa comercios, electrónica Argentina, muebles Argentina",
  },
  PRODUCTOS: {
    title: "Productos | Red Futura | Grupo de Compras | Argentina",
    description:
      "Explora nuestra amplia gama de productos: electrónica, electrodomésticos, muebles, colchones y más. Encuentra todo lo que necesitas para tu hogar.",
    keywords: "productos Red Futura, electrónica, electrodomésticos, muebles, colchones, hogar, Argentina",
  },
  PROVEEDORES: {
    title: "Proveedores | Red Futura | Grupo de Compras | Argentina",
    description:
      "Conoce a los proveedores que forman parte de Red Futura, el grupo de compras líder en electrónica, muebles y artículos para el hogar en Argentina.",
    keywords: "proveedores Red Futura, marcas, fabricantes, distribuidores, Argentina, electrónica, muebles",
  },
  PRIVACIDAD: {
    title: "Política de Privacidad | Red Futura",
    description:
      "Conoce cómo Red Futura recopila, utiliza y protege tu información personal. Tu privacidad es importante para nosotros.",
    keywords: "política de privacidad, protección de datos, Red Futura, información personal, seguridad",
  },
  TERMINOS: {
    title: "Términos y Condiciones | Red Futura",
    description:
      "Lee los términos y condiciones de uso del sitio web de Red Futura. Conoce tus derechos y responsabilidades al utilizar nuestros servicios.",
    keywords: "términos y condiciones, uso del sitio, Red Futura, condiciones de uso, política de uso",
  },
  NOT_FOUND: {
    title: "Página no encontrada | Red Futura",
    description: "La página que buscas no existe o ha sido movida.",
    keywords: "404, página no encontrada, Red Futura",
  },
} as const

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
    fbq: (...args: any[]) => void
    _fbq: any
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

// Initialize Meta Pixel
export function initializeMetaPixel() {
  if (typeof window !== "undefined" && window.fbq) {
    window.fbq("init", META_PIXEL_ID)
    window.fbq("track", "PageView")
  }
}

// Initialize all tracking services
export function initializeAllTracking() {
  initializeGA()
  initializeGoogleAds()
  initializeMetaPixel()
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

// Meta Pixel Conversion Events
export function trackMetaPixelConversion(conversionLabel: string) {
  if (typeof window !== "undefined" && window.fbq) {
    window.fbq("track", conversionLabel)
  }
  console.log("Meta Pixel conversion tracked:", { conversionLabel })
}
