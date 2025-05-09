"use client"

import type React from "react"
import { useState, useEffect } from "react"

/**
 * Función para animar elementos cuando aparecen en el viewport durante el scroll
 * @param selector - Selector CSS de los elementos a animar
 * @param activeClass - Clase CSS que se añadirá cuando el elemento sea visible
 * @param threshold - Porcentaje del elemento que debe ser visible para activar la animación (0-100)
 * @param once - Si es true, la animación solo se ejecuta una vez
 */
export function animateOnScroll(
  selector: string,
  activeClass = "animate-visible",
  threshold = 20,
  once = true,
): () => void {
  // Convertir threshold a valor entre 0 y 1
  const thresholdRatio = threshold / 100

  // Función para verificar si un elemento está en el viewport
  const isElementInViewport = (el: Element): boolean => {
    const rect = el.getBoundingClientRect()
    const windowHeight = window.innerHeight || document.documentElement.clientHeight

    // Elemento está en viewport si su parte superior está por debajo del borde superior
    // y su parte inferior está por encima del borde inferior
    const vertInView = rect.top <= windowHeight * (1 - thresholdRatio) && rect.top + rect.height >= 0

    return vertInView
  }

  // Función para manejar el scroll con IntersectionObserver si está disponible
  const setupObservers = (): void => {
    const elements = document.querySelectorAll(selector)

    // Usar IntersectionObserver si está disponible para mejor rendimiento
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add(...activeClass.split(" "))

              // Si once es true, dejar de observar este elemento
              if (once) {
                entry.target.classList.add("animation-done")
                observer.unobserve(entry.target)
              }
            } else if (!once) {
              entry.target.classList.remove(...activeClass.split(" "))
            }
          })
        },
        {
          rootMargin: `0px 0px -${threshold}% 0px`,
          threshold: 0.01,
        },
      )

      elements.forEach((element) => {
        // No observar elementos que ya tienen la clase animation-done
        if (!element.classList.contains("animation-done")) {
          observer.observe(element)
        }
      })

      return () => {
        elements.forEach((element) => observer.unobserve(element))
      }
    } else {
      // Fallback para navegadores que no soportan IntersectionObserver
      const handleScroll = (): void => {
        elements.forEach((element) => {
          if (isElementInViewport(element)) {
            element.classList.add(...activeClass.split(" "))

            // Si once es true, eliminar este elemento de la lista de elementos a animar
            if (once) {
              element.classList.add("animation-done")
            }
          } else if (!once && element.classList.contains(activeClass)) {
            element.classList.remove(...activeClass.split(" "))
          }
        })
      }

      // Optimización: debounce para mejorar rendimiento
      let isScrolling: number
      const debouncedScroll = () => {
        window.clearTimeout(isScrolling)
        isScrolling = window.setTimeout(handleScroll, 10)
      }

      // Añadir event listener
      window.addEventListener("scroll", debouncedScroll, { passive: true })

      // Ejecutar una vez al inicio para elementos ya visibles
      setTimeout(handleScroll, 100)

      // Retornar función para limpiar event listeners
      return () => {
        window.removeEventListener("scroll", debouncedScroll)
      }
    }
  }

  // Configurar los observadores
  return setupObservers()
}

/**
 * Función para detectar si el usuario prefiere reducir el movimiento
 * @returns boolean - true si el usuario prefiere reducir el movimiento
 */
export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

/**
 * Función para verificar si un elemento está visible en el viewport
 * @param element - Elemento DOM a verificar
 * @param threshold - Porcentaje del elemento que debe ser visible (0-1)
 * @returns boolean - true si el elemento está visible
 */
export function isElementVisible(element: Element, threshold = 0.2): boolean {
  if (!element) return false

  const rect = element.getBoundingClientRect()
  const windowHeight = window.innerHeight || document.documentElement.clientHeight

  // Elemento está visible si su parte superior está por debajo del umbral superior
  // y su parte inferior está por encima del umbral inferior
  return rect.top <= windowHeight * (1 - threshold) && rect.bottom >= windowHeight * threshold
}

/**
 * Hook personalizado para detectar cuando un elemento es visible en el viewport
 * @param ref - Referencia al elemento React
 * @param threshold - Porcentaje del elemento que debe ser visible (0-1)
 * @param once - Si es true, solo detecta la primera vez que es visible
 * @returns boolean - true si el elemento está visible
 */

export function useElementVisibility(ref: React.RefObject<HTMLElement>, threshold = 0.2, once = true): boolean {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    // Usar IntersectionObserver si está disponible
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !isVisible) {
              setIsVisible(true)
              if (once) {
                observer.unobserve(element)
              }
            } else if (!once && !entry.isIntersecting && isVisible) {
              setIsVisible(false)
            }
          })
        },
        {
          threshold: threshold,
          rootMargin: "0px",
        },
      )

      observer.observe(element)
      return () => observer.unobserve(element)
    } else {
      // Fallback para navegadores que no soportan IntersectionObserver
      const checkVisibility = () => {
        if (!element) return

        const visible = isElementVisible(element, threshold)

        if (visible && !isVisible) {
          setIsVisible(true)
        } else if (!once && !visible && isVisible) {
          setIsVisible(false)
        }
      }

      // Verificar visibilidad inicial
      checkVisibility()

      // Agregar listener de scroll
      window.addEventListener("scroll", checkVisibility, { passive: true })

      return () => {
        window.removeEventListener("scroll", checkVisibility)
      }
    }
  }, [ref, threshold, once, isVisible])

  return isVisible
}
