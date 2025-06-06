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
