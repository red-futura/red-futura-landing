"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useContactModal } from "@/contexts/contact-modal-context"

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
  const { openModal } = useContactModal()

  // Determinar cuántas tarjetas son visibles según el ancho de la pantalla
  useEffect(() => {
    const updateVisibleCards = () => {
      const width = window.innerWidth
      if (width < 480) {
        setVisibleCards(1) // Móviles pequeños
      } else if (width < 640) {
        setVisibleCards(2) // Móviles
      } else if (width < 768) {
        setVisibleCards(2) // Tablets pequeñas
      } else {
        setVisibleCards(4) // Tablets y más grandes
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
    setCanScrollRight(currentIndex < products.length - 1)
  }, [currentIndex, products.length])

  // Asegurar que el carrusel vuelva al inicio cuando cambia el tamaño de la ventana o los productos
  useEffect(() => {
    // Resetear a la primera tarjeta
    setCurrentIndex(0)

    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollLeft = 0
    }
  }, [products, visibleCards])

  // Función para obtener el ancho de una tarjeta
  const getCardWidth = (): number => {
    if (!scrollContainerRef.current || !scrollContainerRef.current.firstElementChild) {
      return 0
    }

    const firstCard = scrollContainerRef.current.firstElementChild as HTMLElement
    // Incluir el margen en el cálculo
    const style = window.getComputedStyle(firstCard)
    const marginLeft = Number.parseInt(style.marginLeft || "0", 10)
    const marginRight = Number.parseInt(style.marginRight || "0", 10)

    return firstCard.offsetWidth + marginLeft + marginRight
  }

  // Funciones para desplazar el carrusel de a 1 elemento
  const scrollLeft = () => {
    if (currentIndex > 0) {
      const newIndex = currentIndex - 1
      setCurrentIndex(newIndex)

      if (scrollContainerRef.current) {
        const cardWidth = getCardWidth()
        scrollContainerRef.current.scrollTo({
          left: cardWidth * newIndex,
          behavior: "smooth",
        })
      }
    }
  }

  const scrollRight = () => {
    if (currentIndex < products.length - 1) {
      const newIndex = currentIndex + 1
      setCurrentIndex(newIndex)

      if (scrollContainerRef.current) {
        const cardWidth = getCardWidth()
        scrollContainerRef.current.scrollTo({
          left: cardWidth * newIndex,
          behavior: "smooth",
        })
      }
    }
  }

  // Manejar clic en el botón de contacto
  const handleContactClick = (e: React.MouseEvent) => {
    e.preventDefault()
    openModal()
  }

  // Función para obtener URL de imagen segura
  const getSafeImageUrl = (imageUrl: string | undefined | null): string => {
    if (!imageUrl || imageUrl.trim() === "") {
      return FALLBACK_IMAGE
    }
    return imageUrl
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
        {/* Botones de navegación - Siempre visibles */}
        <button
          onClick={scrollLeft}
          className={`absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-md hover:bg-gray-50 transition-all ${
            canScrollLeft ? "opacity-100" : "opacity-50 cursor-not-allowed"
          }`}
          disabled={!canScrollLeft}
          aria-label="Ver producto anterior"
        >
          <ChevronLeft className="h-5 w-5 text-redfutura-blue" />
        </button>

        <button
          onClick={scrollRight}
          className={`absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-md hover:bg-gray-50 transition-all ${
            canScrollRight ? "opacity-100" : "opacity-50 cursor-not-allowed"
          }`}
          disabled={!canScrollRight}
          aria-label="Ver siguiente producto"
        >
          <ChevronRight className="h-5 w-5 text-redfutura-blue" />
        </button>

        {/* Carrusel de productos - Alineado con el margen izquierdo */}
        <div className="w-full overflow-hidden">
          <div className="content-container px-0">
            <div
              ref={scrollContainerRef}
              className="flex overflow-hidden pb-4 -mx-0 snap-x"
              style={{
                scrollbarWidth: "none",
                msOverflowStyle: "none",
              }}
            >
              {products.length > 0 ? (
                products.map((product, index) => (
                  <div
                    key={product.id}
                    className={`flex-shrink-0 ${index > 0 ? "ml-4" : ""} w-[calc(100%-32px)] xs:w-[calc(50%-16px)] sm:w-[calc(50%-16px)] md:w-[calc(25%-16px)] lg:w-[calc(25%-16px)] xl:w-[calc(25%-16px)] min-w-[240px] snap-start`}
                  >
                    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all border border-gray-100 h-full flex flex-col overflow-hidden">
                      {/* Imagen del producto */}
                      <div className="relative h-40 flex items-center justify-center p-4 bg-white rounded-t-xl">
                        <Image
                          src={getSafeImageUrl(product.image) || "/placeholder.svg"}
                          alt={product.name || "Producto"}
                          width={150}
                          height={150}
                          className="object-contain max-h-full max-w-full transition-transform hover:scale-105"
                        />
                      </div>

                      {/* Información del producto */}
                      <div className="p-4 flex flex-col flex-grow bg-white border-t border-gray-100">
                        <span className="text-xs text-gray-500 uppercase tracking-wider font-medium">
                          {product.brand}
                        </span>
                        <h3 className="font-medium text-redfutura-blue mb-2 text-base line-clamp-2 h-12">
                          {product.name}
                        </h3>

                        {product.description && (
                          <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-grow">{product.description}</p>
                        )}

                        {/* Botón de consulta actualizado con el nuevo estilo */}
                        <div className="mt-auto">
                          <button
                            onClick={handleContactClick}
                            className="bg-gradient-to-r from-redfutura-red to-redfutura-red-bright hover:from-redfutura-red-dark hover:to-redfutura-red text-white font-medium py-2 px-3 rounded-md shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 w-full text-center text-sm"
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
