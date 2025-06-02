"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useContactModal } from "@/contexts/contact-modal-context"
import { useAnalytics } from "@/hooks/use-analytics"

// Definición de tipos
interface Product {
  id: number
  name: string
  brand: string
  description?: string
  image: string
}

interface ProductSectionProps {
  title: string
  description: string
  products: Product[]
  sectionId: string
}

// Imagen de fallback
const FALLBACK_IMAGE = "/placeholder.svg?height=200&width=200"

export default function ProductSection({ title, description, products = [], sectionId }: ProductSectionProps) {
  // Referencias y estados
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)
  const [visibleCards, setVisibleCards] = useState(4) // Por defecto 4 tarjetas visibles
  const [currentIndex, setCurrentIndex] = useState(0) // Índice del primer elemento visible
  const [screenSize, setScreenSize] = useState("large")
  const { openModal } = useContactModal()
  const { trackCTAClick } = useAnalytics()

  // Asegurar que products sea siempre un array
  const safeProducts = Array.isArray(products) ? products : []

  // Determinar cuántas tarjetas son visibles según el ancho de la pantalla
  useEffect(() => {
    const updateVisibleCards = () => {
      const width = window.innerWidth
      if (width < 640) {
        setVisibleCards(2) // Móviles: 2 tarjetas
        setScreenSize("small")
      } else if (width < 1024) {
        setVisibleCards(3) // Tablets: 3 tarjetas
        setScreenSize("medium")
      } else {
        setVisibleCards(4) // Desktops: 4 tarjetas
        setScreenSize("large")
      }
    }

    // Actualizar al cargar y al cambiar el tamaño de la ventana
    updateVisibleCards()
    window.addEventListener("resize", updateVisibleCards)
    return () => window.removeEventListener("resize", updateVisibleCards)
  }, [])

  // Actualizar estados de navegación basados en el índice actual
  useEffect(() => {
    setCanScrollLeft(currentIndex > 0)
    setCanScrollRight(currentIndex < safeProducts.length - visibleCards)
  }, [currentIndex, safeProducts.length, visibleCards])

  // Asegurar que el carrusel vuelva al inicio cuando cambia el tamaño de la ventana o los productos
  useEffect(() => {
    // Resetear a la primera tarjeta
    setCurrentIndex(0)

    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollLeft = 0
    }
  }, [safeProducts, visibleCards])

  // Funciones para desplazar el carrusel de a 1 elemento
  const scrollLeft = () => {
    if (currentIndex > 0) {
      const newIndex = currentIndex - 1
      setCurrentIndex(newIndex)

      // Desplazamiento manual para asegurar precisión
      if (scrollContainerRef.current) {
        const cards = Array.from(scrollContainerRef.current.children)
        if (cards.length > newIndex) {
          const targetCard = cards[newIndex] as HTMLElement
          scrollContainerRef.current.scrollLeft = targetCard.offsetLeft
        }
      }
    }
  }

  const scrollRight = () => {
    if (currentIndex < safeProducts.length - visibleCards) {
      const newIndex = currentIndex + 1
      setCurrentIndex(newIndex)

      // Desplazamiento manual para asegurar precisión
      if (scrollContainerRef.current) {
        const cards = Array.from(scrollContainerRef.current.children)
        if (cards.length > newIndex) {
          const targetCard = cards[newIndex] as HTMLElement
          scrollContainerRef.current.scrollLeft = targetCard.offsetLeft
        }
      }
    }
  }

  // Manejar clic en el botón de contacto
  const handleContactClick = (e: React.MouseEvent) => {
    e.preventDefault()
    trackCTAClick("product_consultar", "productos_section")
    openModal()
  }

  // Función para obtener URL de imagen segura
  const getSafeImageUrl = (imageUrl: string | undefined | null): string => {
    if (!imageUrl || imageUrl.trim() === "") {
      return FALLBACK_IMAGE
    }
    return imageUrl
  }

  // Función para obtener las clases de ancho según el tamaño de pantalla
  const getCardWidthClasses = () => {
    switch (screenSize) {
      case "small":
        return "w-[calc(50%-8px)]" // 2 cards por fila
      case "medium":
        return "w-[calc(33.333%-12px)]" // 3 cards por fila
      default:
        return "w-[calc(25%-12px)]" // 4 cards por fila
    }
  }

  return (
    <section id={sectionId} className="py-8 border-t border-gray-200 w-full">
      {/* Encabezado de sección */}
      <div className="content-container mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-redfutura-blue">{title}</h2>
        <p className="text-gray-600 mt-1">{description}</p>
      </div>

      {/* Contenedor del carrusel - Ocupa todo el ancho */}
      <div className="w-full relative">
        {/* Botones de navegación - Solo visibles si hay productos */}
        {safeProducts.length > 0 && (
          <>
            <button
              onClick={scrollLeft}
              className={`absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white !rounded-full p-2 shadow-md hover:bg-gray-50 transition-all ${
                canScrollLeft ? "opacity-100" : "opacity-50 cursor-not-allowed"
              }`}
              disabled={!canScrollLeft}
              aria-label="Ver producto anterior"
            >
              <ChevronLeft className="h-5 w-5 text-redfutura-blue" />
            </button>

            <button
              onClick={scrollRight}
              className={`absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white !rounded-full p-2 shadow-md hover:bg-gray-50 transition-all ${
                canScrollRight ? "opacity-100" : "opacity-50 cursor-not-allowed"
              }`}
              disabled={!canScrollRight}
              aria-label="Ver siguiente producto"
            >
              <ChevronRight className="h-5 w-5 text-redfutura-blue" />
            </button>
          </>
        )}

        {/* Carrusel de productos - Alineado con el margen izquierdo */}
        <div className="w-full overflow-hidden">
          <div className="content-container px-0">
            <div
              ref={scrollContainerRef}
              className="flex overflow-hidden pb-4 -mx-0 snap-none"
              style={{
                scrollbarWidth: "none",
                msOverflowStyle: "none",
                scrollBehavior: "smooth",
              }}
            >
              {safeProducts.length > 0 ? (
                safeProducts.map((product, index) => (
                  <div
                    key={product.id}
                    className={`flex-shrink-0 ${index > 0 ? "ml-4" : ""} ${getCardWidthClasses()} min-w-[150px]`}
                  >
                    <div className="bg-white !rounded-xl shadow-none hover:shadow-md transition-all duration-300 border border-gray-100 h-full flex flex-col overflow-hidden hover-elevate">
                      {/* Imagen del producto */}
                      <div className="relative h-32 sm:h-40 flex items-center justify-center p-3 bg-white !rounded-t-xl">
                        <Image
                          src={getSafeImageUrl(product.image) || "/placeholder.svg"}
                          alt={product.name || "Producto"}
                          width={120}
                          height={120}
                          className="object-contain max-h-full max-w-full transition-transform hover:scale-105"
                        />
                      </div>

                      {/* Información del producto */}
                      <div className="p-3 flex flex-col flex-grow bg-white border-t border-gray-100">
                        <span className="text-xs text-gray-500 uppercase tracking-wider font-medium">
                          {product.brand}
                        </span>
                        <h3 className="font-medium text-redfutura-blue mb-2 text-sm sm:text-base line-clamp-2 h-10 sm:h-12">
                          {product.name}
                        </h3>

                        {product.description && (
                          <p className="text-gray-600 text-xs sm:text-sm mb-3 line-clamp-2 flex-grow">
                            {product.description}
                          </p>
                        )}

                        {/* Botón de consulta */}
                        <div className="mt-auto">
                          <button
                            onClick={handleContactClick}
                            className="bg-redfutura-red hover:bg-redfutura-red-dark text-white font-medium py-1.5 sm:py-2 px-3 !rounded-md shadow-sm hover:shadow-lg transition-all duration-300 w-full text-center text-xs sm:text-sm"
                          >
                            Consultar
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="w-full py-8 text-center text-gray-500">
                  No hay productos disponibles en esta categoría.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
