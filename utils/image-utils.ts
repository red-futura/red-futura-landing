/**
 * Utilidades de imagen consolidadas
 * Combina funcionalidades de image-helpers.ts, image-optimization.ts y image-utils.ts
 */

/**
 * Procesa una URL de imagen para asegurarse de que sea válida
 * @param src URL de la imagen
 * @param fallbackText Texto alternativo para generar un placeholder si la imagen falla
 * @returns URL procesada
 */
export function processImageUrl(src: string, fallbackText = "Imagen"): string {
  if (!src) return generatePlaceholderUrl(fallbackText)

  // Si es una URL externa que contiene v0.blob.com, reemplazarla con un placeholder
  if (src.includes("v0.blob.com")) {
    return generatePlaceholderUrl(fallbackText)
  }
  // Si es una URL absoluta (http/https), mantenerla igual
  else if (src.startsWith("http")) {
    return src
  }
  // Si ya comienza con /, mantenerla igual
  else if (src.startsWith("/")) {
    return src
  }
  // En cualquier otro caso, añadir / al principio
  else {
    return `/${src}`
  }
}

/**
 * Genera una URL de placeholder para usar cuando una imagen falla
 * @param alt Texto alternativo para la imagen
 * @param width Ancho del placeholder
 * @param height Alto del placeholder
 * @returns URL del placeholder
 */
export function generatePlaceholderUrl(alt: string, width = 300, height = 300): string {
  return `/placeholder.svg?height=${height}&width=${width}&query=${encodeURIComponent(alt)}`
}

/**
 * Convierte una imagen a formato WebP si el navegador lo soporta
 * @param src URL de la imagen original
 * @returns URL de la imagen en formato WebP si es posible, o la URL original
 */
export async function convertToWebP(src: string): Promise<string> {
  // Si ya es WebP o SVG, devolver la URL original
  if (src.includes(".webp") || src.includes(".svg") || src.startsWith("data:")) {
    return src
  }

  // Verificar si el navegador soporta WebP
  if (typeof window !== "undefined") {
    const canvas = document.createElement("canvas")
    if (canvas.toDataURL("image/webp").indexOf("data:image/webp") === 0) {
      // El navegador soporta WebP, intentar usar la versión WebP si existe
      const webpSrc = src.replace(/\.(png|jpe?g)$/i, ".webp")

      try {
        // Verificar si la versión WebP existe
        const response = await fetch(webpSrc, { method: "HEAD" })
        if (response.ok) {
          return webpSrc
        }
      } catch (error) {
        console.error("Error al verificar la imagen WebP:", error)
      }
    }
  }

  return src
}

/**
 * Calcula el tamaño óptimo para una imagen según el dispositivo
 * @param containerWidth Ancho del contenedor de la imagen en píxeles
 * @returns Tamaño óptimo para la imagen
 */
export function getOptimalImageSize(containerWidth: number): number {
  // Multiplicar por la densidad de píxeles del dispositivo
  const pixelRatio = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1
  const optimalWidth = containerWidth * pixelRatio

  // Redondear al múltiplo de 100 más cercano para mejor caché
  return Math.ceil(optimalWidth / 100) * 100
}

/**
 * Genera un valor para el atributo 'sizes' de Next.js Image
 * @param mobileWidth Ancho en dispositivos móviles
 * @param tabletWidth Ancho en tablets
 * @param desktopWidth Ancho en escritorio
 * @returns String con el valor para el atributo 'sizes'
 */
export function generateSizesAttribute(
  mobileWidth: number | string,
  tabletWidth: number | string,
  desktopWidth: number | string,
): string {
  return `(max-width: 640px) ${mobileWidth}px, (max-width: 1024px) ${tabletWidth}px, ${desktopWidth}px`
}

/**
 * Genera un placeholder de baja calidad para una imagen
 * @param src URL de la imagen
 * @param width Ancho del placeholder
 * @param height Alto del placeholder
 * @returns URL del placeholder
 */
export function generateLowQualityPlaceholder(src: string, width = 10, height = 10): string {
  // En un entorno real, esto podría generar un placeholder real
  // Para este ejemplo, usamos un placeholder genérico
  return `/placeholder.svg?height=${height}&width=${width}&query=loading`
}

/**
 * Convierte una URL de Google Drive a un formato más confiable para mostrar imágenes
 * @param url URL de Google Drive
 * @returns URL convertida
 */
export function convertGoogleDriveUrl(url: string): string {
  try {
    // Si no es una URL de Google Drive, devolverla tal cual
    if (!url || !url.includes("drive.google.com")) {
      return url
    }

    let fileId = ""

    // Extraer el ID del archivo según el formato de la URL
    if (url.includes("/file/d/")) {
      // Formato: https://drive.google.com/file/d/FILE_ID/view
      fileId = url.split("/file/d/")[1].split("/")[0]
    } else if (url.includes("id=")) {
      // Formato: https://drive.google.com/open?id=FILE_ID o https://drive.google.com/uc?export=view&id=FILE_ID
      fileId = url.split("id=")[1].split("&")[0]
    } else {
      // Si no se puede extraer el ID, devolver la URL original
      return url
    }

    if (!fileId) {
      return url
    }

    // Usar el formato de miniatura que es más confiable para mostrar imágenes
    return `https://drive.google.com/thumbnail?id=${fileId}&sz=w1000`
  } catch (error) {
    console.error("Error al convertir URL de Google Drive:", error)
    return url
  }
}

/**
 * Verifica si una URL es válida
 * @param url URL a verificar
 * @returns true si la URL es válida, false en caso contrario
 */
export function isValidUrl(url: string): boolean {
  try {
    new URL(url)
    return true
  } catch (e) {
    return false
  }
}

/**
 * Crea una URL de imagen de respaldo con el nombre del proveedor
 * @param name Nombre del proveedor
 * @returns URL de la imagen de respaldo
 */
export function createFallbackImageUrl(name: string): string {
  // Crear una URL para una imagen de respaldo con el nombre del proveedor
  const encodedName = encodeURIComponent(name)
  return `/placeholder.svg?height=100&width=200&query=${encodedName}`
}

/**
 * Genera iniciales para placeholder
 * @param text Texto del que extraer iniciales
 * @returns Iniciales (máximo 2 caracteres)
 */
export function generateInitials(text: string): string {
  if (!text) return "IM"

  return text
    .split(" ")
    .map((word) => word[0])
    .join("")
    .substring(0, 2)
    .toUpperCase()
}

/**
 * Procesa URLs de imagen de forma segura
 * @param url URL de la imagen
 * @param fallbackText Texto para el placeholder si la URL no es válida
 * @returns URL procesada y segura
 */
export function getSafeImageUrl(url: string, fallbackText = "Imagen"): string {
  if (!url || !isValidUrl(url)) {
    return generatePlaceholderUrl(fallbackText)
  }

  if (url.includes("drive.google.com")) {
    return convertGoogleDriveUrl(url)
  }

  return processImageUrl(url, fallbackText)
}

/**
 * Precargar una imagen para mejorar el rendimiento
 * @param src URL de la imagen a precargar
 */
export function preloadImage(src: string): void {
  if (typeof window === "undefined") return

  const img = new Image()
  img.src = processImageUrl(src)
}

/**
 * Precargar múltiples imágenes
 * @param srcs Array de URLs de imágenes a precargar
 */
export function preloadImages(srcs: string[]): void {
  srcs.forEach((src) => preloadImage(src))
}
