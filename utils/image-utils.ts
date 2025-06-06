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
