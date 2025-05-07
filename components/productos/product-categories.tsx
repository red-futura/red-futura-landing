"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { scrollToSection } from "@/utils/scroll-utils"

const categories = [
  {
    id: 1,
    name: "Celulares",
    slug: "celulares",
    icon: "/icons/celular.webp",
  },
  {
    id: 2,
    name: "TV & Video",
    slug: "tv-video",
    icon: "/icons/tv.webp",
  },
  {
    id: 3,
    name: "Tecnología",
    slug: "tecnologia",
    icon: "/icons/compu.webp",
  },
  {
    id: 4,
    name: "Audio",
    slug: "audio",
    icon: "/icons/audio.webp",
  },
  {
    id: 5,
    name: "Lavado",
    slug: "electrodomesticos",
    icon: "/icons/lavadora.webp",
  },
  {
    id: 6,
    name: "Heladeras",
    slug: "heladeras",
    icon: "/icons/heladera.webp",
  },
  {
    id: 7,
    name: "Cocinas",
    slug: "cocinas",
    icon: "/icons/cocina.webp",
  },
  {
    id: 8,
    name: "Climatización",
    slug: "climatizacion",
    icon: "/icons/aire.webp",
  },
  {
    id: 9,
    name: "Cuidado Personal",
    slug: "cuidado-personal",
    icon: "/icons/cuidado-personal.webp",
  },
  {
    id: 10,
    name: "Muebles",
    slug: "muebles",
    icon: "/icons/silla.webp",
  },
  {
    id: 11,
    name: "Colchones",
    slug: "colchones",
    icon: "/icons/colchon.webp",
  },
  {
    id: 12,
    name: "Herramientas",
    slug: "herramientas",
    icon: "/icons/taladro.webp",
  },
  {
    id: 13,
    name: "Bicicletas & Motos",
    slug: "bicicletas-motos",
    icon: "/icons/bicicleta.webp",
  },
]

// Exportar las categorías para que puedan ser usadas en otros componentes
export const productCategories = categories

export default function ProductCategories() {
  const scrollContainerRef = useRef(null)
  const [isMobile, setIsMobile] = useState(false)
  const [isSmallScreen, setIsSmallScreen] = useState(false)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  // Detectar tamaño de pantalla
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768)
      setIsSmallScreen(window.innerWidth < 640)
    }

    checkScreenSize()
    window.addEventListener("resize", checkScreenSize)
    return () => window.removeEventListener("resize", checkScreenSize)
  }, [])

  // Función para manejar el scroll a la sección
  const handleScrollToSection = useCallback((slug) => {
    // Usar la función de utilidad para el scroll sin cambiar ningún estado
    scrollToSection(slug)
  }, [])

  // Comprobar si se puede hacer scroll a la izquierda o derecha
  useEffect(() => {
    const checkScrollability = () => {
      if (scrollContainerRef.current) {
        const container = scrollContainerRef.current
        setCanScrollLeft(container.scrollLeft > 0)
        setCanScrollRight(container.scrollLeft < container.scrollWidth - container.clientWidth - 5)
      }
    }

    const container = scrollContainerRef.current
    if (container) {
      container.addEventListener("scroll", checkScrollability)
      checkScrollability()
      return () => container.removeEventListener("scroll", checkScrollability)
    }
  }, [isMobile])

  // Funciones para desplazar la barra de categorías
  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -200, behavior: "smooth" })
    }
  }

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 200, behavior: "smooth" })
    }
  }

  return (
    <div className="py-4">
      <div className="relative">
        {/* Flechas de navegación para móvil con scroll horizontal */}
        {isMobile && !isSmallScreen && (
          <>
            <button
              onClick={scrollLeft}
              className={`absolute left-0 top-1/2 transform -translate-y-1/2 z-10 bg-white p-1 !rounded-r-md ${
                canScrollLeft ? "opacity-100" : "opacity-0 pointer-events-none"
              } transition-opacity`}
              aria-label="Desplazar a la izquierda"
            >
              <ChevronLeft className="h-6 w-6 text-redfutura-blue-dark" />
            </button>
            <button
              onClick={scrollRight}
              className={`absolute right-0 top-1/2 transform -translate-y-1/2 z-10 bg-white p-1 !rounded-l-md ${
                canScrollRight ? "opacity-100" : "opacity-0 pointer-events-none"
              } transition-opacity`}
              aria-label="Desplazar a la derecha"
            >
              <ChevronRight className="h-6 w-6 text-redfutura-blue-dark" />
            </button>
          </>
        )}

        {/* Barra de categorías - Modificada para pantallas pequeñas */}
        <div
          ref={scrollContainerRef}
          className={`${
            isSmallScreen
              ? "grid grid-cols-6 gap-1"
              : isMobile
                ? "flex overflow-x-auto scrollbar-hide px-6"
                : "grid grid-cols-5 md:grid-cols-7 lg:grid-cols-13"
          } py-2`}
        >
          {categories.map((category) => (
            <button
              id={`cat-btn-${category.slug}`}
              key={category.id}
              onClick={() => handleScrollToSection(category.slug)}
              className={`flex flex-col items-center justify-center px-1 py-1 !rounded-md transition-all ${
                isMobile && !isSmallScreen ? "flex-shrink-0 mx-1" : ""
              } hover:bg-redfutura-blue hover:bg-opacity-5`}
            >
              <div className={`${isSmallScreen ? "w-8 h-8" : "w-12 h-12"} mb-1 relative`}>
                <Image
                  src={category.icon || "/placeholder.svg"}
                  alt={category.name}
                  width={isSmallScreen ? 32 : 50}
                  height={isSmallScreen ? 32 : 50}
                  className="object-contain"
                />
              </div>
              <span
                className={`text-xs font-medium text-center whitespace-normal ${isSmallScreen ? "w-16 text-[10px]" : "w-20"} leading-tight text-redfutura-blue-dark`}
              >
                {category.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
