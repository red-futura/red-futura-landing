/**
 * Procesa una URL de imagen para asegurarse de que sea válida
 * @param src URL de la imagen
 * @param fallbackText Texto alternativo para generar un placeholder si la imagen falla
 * @returns URL procesada
 */
export function processImageUrl(src: string, fallbackText = "Imagen"): string {
  // Si es una URL externa que contiene v0.blob.com, reemplazarla con un placeholder
  if (src.includes("v0.blob.com")) {
    return `/placeholder.svg?height=300&width=300&query=${encodeURIComponent(fallbackText)}`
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
