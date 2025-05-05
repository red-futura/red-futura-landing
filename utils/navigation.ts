/**
 * Función para manejar la navegación a la parte superior de la página
 * @param router - El router de Next.js
 * @param path - La ruta a la que navegar
 */
export const navigateToTop = (router, path: string) => {
  router.push(path)

  // Esperar un momento para que la navegación se complete
  setTimeout(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }, 100)
}

/**
 * Función para manejar la navegación a una sección específica
 * @param router - El router de Next.js
 * @param path - La ruta a la que navegar
 * @param sectionId - El ID de la sección a la que desplazarse
 */
export const navigateToSection = (router, path: string, sectionId: string) => {
  router.push(`${path}#${sectionId}`)

  // Esperar un momento para que la navegación se complete
  setTimeout(() => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }, 100)
}
