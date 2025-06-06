"use client"

// Configuración centralizada de Google Analytics
export const GA_CONFIG = {
  TRACKING_ID: "G-2XJHH8J5QG",
  SCRIPT_URL: "https://www.googletagmanager.com/gtag/js",
} as const

// Configuración de tags por página
export const PAGE_TAGS = {
  HOME: {
    title: "Red Futura | Grupo de Compras | Argentina",
    description:
      "Red Futura es un grupo de compras de comercio de electrónica, muebles y artículos para el hogar que une a más de 140 comercios en Argentina, ofreciendo mejores precios y condiciones comerciales.",
    keywords:
      "red de compras, grupo de compras, artículos para el hogar, electrodomésticos, muebles, tecnología, mayorista, proveedores, Argentina",
  },
  INTEGRANTES: {
    title: "Integrantes | Red Futura",
    description:
      "Conoce a los más de 150 comercios que forman parte de Red Futura en toda Argentina. Encuentra integrantes cerca de tu ubicación.",
    keywords: "integrantes red futura, comercios asociados, mapa comercios, red de compras argentina",
  },
  PRODUCTOS: {
    title: "Productos | Red Futura",
    description:
      "Explora nuestra amplia gama de productos: electrodomésticos, muebles, tecnología, herramientas y más. Mejores precios para comercios asociados.",
    keywords: "productos red futura, electrodomésticos, muebles, tecnología, herramientas, mayorista",
  },
  PROVEEDORES: {
    title: "Proveedores | Red Futura",
    description:
      "Conoce a nuestros proveedores de confianza. Acceso exclusivo a los mejores fabricantes y distribuidores de Argentina.",
    keywords: "proveedores red futura, fabricantes, distribuidores, mayoristas argentina",
  },
} as const

// Declarar gtag y dataLayer como globales
declare global {
  interface Window {
    gtag: (...args: any[]) => void
    dataLayer: any[]
  }
}

// Función para inicializar Google Analytics
export const initializeGA = () => {
  if (typeof window !== "undefined") {
    window.dataLayer = window.dataLayer || []
    function gtag(...args: any[]) {
      window.dataLayer.push(args)
    }
    window.gtag = gtag
    gtag("js", new Date())
    gtag("config", GA_CONFIG.TRACKING_ID)
  }
}

// Función para trackear page views
export const trackPageView = (pageName: string) => {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("config", GA_CONFIG.TRACKING_ID, {
      page_title: PAGE_TAGS[pageName as keyof typeof PAGE_TAGS]?.title || pageName,
      page_location: window.location.href,
    })
  }
}

// Función para cargar Google Analytics
export const loadGoogleAnalytics = () => {
  if (typeof window !== "undefined" && !window.gtag) {
    // Crear el script de GA
    const script = document.createElement("script")
    script.async = true
    script.src = `${GA_CONFIG.SCRIPT_URL}?id=${GA_CONFIG.TRACKING_ID}`
    document.head.appendChild(script)

    // Inicializar gtag
    window.dataLayer = window.dataLayer || []
    function gtag(...args: any[]) {
      window.dataLayer.push(args)
    }
    window.gtag = gtag
    gtag("js", new Date())
    gtag("config", GA_CONFIG.TRACKING_ID)
  }
}
