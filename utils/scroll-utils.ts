/**
 * Función para desplazarse a una sección específica con un margen exacto
 * @param sectionId - El ID de la sección a la que desplazarse
 */
export function scrollToSection(sectionId: string): void {
  // Pequeño retraso para asegurar que el DOM esté listo
  setTimeout(() => {
    const element = document.getElementById(sectionId)
    if (element) {
      // Valores fijos:
      // - 80px (altura del header)
      // - 20px (margen deseado)
      const offset = 80 + 20

      // Calcular la posición exacta
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - offset

      // Realizar el scroll sin efectos adicionales
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      })

      // Eliminar el efecto de resaltado
      // Comentado para eliminar el efecto de resaltado rojo
      /*
      setTimeout(() => {
        element.classList.add("highlight-section")
        setTimeout(() => {
          element.classList.remove("highlight-section")
        }, 1000)
      }, 300)
      */
    } else {
      console.warn(`Elemento con ID ${sectionId} no encontrado`)
    }
  }, 100)
}

/**
 * Función para navegar a una página y asegurar que se cargue desde el inicio
 * @param url - La URL a la que navegar
 */
export function navigateToPage(url: string): void {
  // Usar window.location.href para una navegación completa
  window.location.href = url
}
