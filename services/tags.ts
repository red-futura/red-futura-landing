// Google Analytics Configuration
export const GOOGLE_ANALYTICS_ID = "G-2XJHH8J5QG"

// Page Tags for SEO
export const PAGE_TAGS = {
  HOME: {
    title: "Red Futura - Conectamos Comercios con Proveedores de Electrodomésticos",
    description:
      "Plataforma líder que conecta más de 1,200 comercios con los mejores proveedores de electrodomésticos, tecnología y productos para el hogar en Argentina.",
    keywords:
      "electrodomésticos, proveedores, comercios, tecnología, hogar, Argentina, Red Futura, distribución, mayorista",
  },
  INTEGRANTES: {
    title: "Integrantes - Red Futura | Comercios Asociados",
    description:
      "Conoce los comercios que forman parte de Red Futura. Más de 1,200 integrantes en todo el país conectados con los mejores proveedores.",
    keywords: "integrantes, comercios, socios, Red Futura, electrodomésticos, distribuidores",
  },
  PRODUCTOS: {
    title: "Productos - Red Futura | Electrodomésticos y Tecnología",
    description:
      "Descubre nuestra amplia gama de productos: electrodomésticos, tecnología, hogar y más. Conectamos comercios con los mejores proveedores.",
    keywords: "productos, electrodomésticos, tecnología, hogar, cocina, audio, computación",
  },
  PROVEEDORES: {
    title: "Proveedores - Red Futura | Socios Estratégicos",
    description:
      "Conoce nuestros proveedores de confianza. Marcas líderes en electrodomésticos, tecnología y productos para el hogar.",
    keywords: "proveedores, marcas, electrodomésticos, tecnología, socios, distribuidores",
  },
  NOT_FOUND: {
    title: "Página no encontrada - Red Futura",
    description: "La página que buscas no existe. Regresa al inicio para explorar nuestros productos y servicios.",
    keywords: "error 404, página no encontrada, Red Futura",
  },
} as const

// Google Analytics Functions
declare global {
  interface Window {
    gtag: (...args: any[]) => void
  }
}

export function trackPageView(path: string) {
  if (typeof window !== "undefined" && window.gtag) {
    console.log("📊 Tracking page view:", path)
    window.gtag("config", GOOGLE_ANALYTICS_ID, {
      page_path: path,
    })
  }
}

export function trackEvent(eventName: string, parameters: Record<string, any> = {}) {
  if (typeof window !== "undefined" && window.gtag) {
    console.log("📊 Tracking event:", eventName, parameters)
    window.gtag("event", eventName, parameters)
  }
}
