"use client"

import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, ArrowUp } from "lucide-react"
import { useContactModal } from "@/contexts/contact-modal-context"
import { trackProductConsult } from "@/services/events"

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
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)
  const [visibleCards, setVisibleCards] = useState(4)
  const [screenSize, setScreenSize] = useState("large")
  const { openModal } = useContactModal()
  const titleRefs = useRef<(HTMLHeadingElement | null)[]>([])

  // Estado para controlar qué títulos están truncados
  const [truncatedTitles, setTruncatedTitles] = useState<{ [key: number]: boolean }>({})

  useEffect(() => {
    const updateVisibleCards = () => {
      const width = window.innerWidth
      if (width < 640) {
        setVisibleCards(2)
        setScreenSize("small")
      } else if (width < 1024) {
        setVisibleCards(3)
        setScreenSize("medium")
      } else {
        setVisibleCards(4)
        setScreenSize("large")
      }
    }

    updateVisibleCards()
    window.addEventListener("resize", updateVisibleCards)
    return () => window.removeEventListener("resize", updateVisibleCards)
  }, [])

  // Detectar títulos truncados
  useEffect(() => {
    const checkTruncatedTitles = () => {
      const newTruncatedTitles: { [key: number]: boolean } = {}

      titleRefs.current.forEach((titleRef, index) => {
        if (titleRef) {
          // Comparar el ancho del contenido con el ancho visible
          const isTruncated = titleRef.scrollWidth > titleRef.clientWidth
          newTruncatedTitles[index] = isTruncated
        }
      })

      setTruncatedTitles(newTruncatedTitles)
    }

    // Ejecutar después de que el DOM se actualice
    const timer = setTimeout(checkTruncatedTitles, 500)

    // Volver a verificar en resize
    window.addEventListener("resize", checkTruncatedTitles)

    return () => {
      clearTimeout(timer)
      window.removeEventListener("resize", checkTruncatedTitles)
    }
  }, [products, screenSize])

  // Detectar si se puede hacer scroll
  useEffect(() => {
    const checkScrollability = () => {
      if (scrollContainerRef.current) {
        const container = scrollContainerRef.current
        setCanScrollLeft(container.scrollLeft > 0)
        setCanScrollRight(container.scrollLeft < container.scrollWidth - container.clientWidth)
      }
    }

    checkScrollability()

    const container = scrollContainerRef.current
    if (container) {
      container.addEventListener("scroll", checkScrollability)
      return () => container.removeEventListener("scroll", checkScrollability)
    }
  }, [products])

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current
      const cardWidth = container.children[0]?.clientWidth || 200
      container.scrollBy({ left: -cardWidth, behavior: "smooth" })
    }
  }

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current
      const cardWidth = container.children[0]?.clientWidth || 200
      container.scrollBy({ left: cardWidth, behavior: "smooth" })
    }
  }

  const getCurrentPage = (): string => {
    if (typeof window === "undefined") return "unknown"

    const pathname = window.location.pathname
    if (pathname === "/" || pathname === "/home") return "home"
    if (pathname === "/integrantes") return "integrantes"
    if (pathname === "/productos") return "productos"
    if (pathname === "/proveedores") return "proveedores"
    return pathname.replace("/", "") || "unknown"
  }

  const handleProductConsult = (product: Product) => {
    const currentPage = getCurrentPage()
    trackProductConsult(product.name, currentPage, sectionId)
    openModal()
  }

  const getSafeImageUrl = (imageUrl: string | undefined | null): string => {
    if (!imageUrl || imageUrl.trim() === "") {
      return FALLBACK_IMAGE
    }
    return imageUrl
  }

  const getCardWidthClasses = () => {
    switch (screenSize) {
      case "small":
        return "w-[calc(50%-8px)]"
      case "medium":
        return "w-[calc(33.333%-12px)]"
      default:
        return "w-[calc(25%-12px)]"
    }
  }

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  // Determinar la clase de line-clamp según el tamaño de pantalla
  const getTitleLineClampClass = () => {
    if (screenSize === "small") {
      return "line-clamp-2"
    }
    return "line-clamp-1" // big screen y tablet
  }

  return (
    <section id={sectionId} className="py-8 border-t border-gray-200 w-full">
      <div className="content-container mb-6 flex justify-between items-center">
        <h2 className="text-2xl md:text-3xl font-bold text-redfutura-blue">{title}</h2>
        <button
          onClick={scrollToTop}
          className="bg-gray-100 hover:bg-gray-200 text-redfutura-blue p-2 rounded-full transition-all"
          aria-label="Volver arriba"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      </div>

      <div className="w-full relative">
        {/* Flechas de navegación - Visibles en todas las resoluciones */}
        <>
          <button
            onClick={scrollLeft}
            className={`absolute left-1 md:left-2 top-1/2 -translate-y-1/2 z-10 bg-gray-100 hover:bg-gray-200 text-redfutura-blue p-2 md:p-3 rounded-full transition-all ${
              canScrollLeft ? "opacity-100" : "opacity-50 cursor-not-allowed"
            }`}
            disabled={!canScrollLeft}
            aria-label="Ver producto anterior"
          >
            <ChevronLeft className="h-4 w-4 md:h-5 md:w-5" />
          </button>

          <button
            onClick={scrollRight}
            className={`absolute right-1 md:right-2 top-1/2 -translate-y-1/2 z-10 bg-gray-100 hover:bg-gray-200 text-redfutura-blue p-2 md:p-3 rounded-full transition-all ${
              canScrollRight ? "opacity-100" : "opacity-50 cursor-not-allowed"
            }`}
            disabled={!canScrollRight}
            aria-label="Ver siguiente producto"
          >
            <ChevronRight className="h-4 w-4 md:h-5 md:w-5" />
          </button>
        </>

        <div className="w-full">
          <div className="content-container px-0">
            <div
              ref={scrollContainerRef}
              className="flex overflow-x-auto pb-4 gap-4 snap-x snap-mandatory scrollbar-hide"
              style={{
                scrollbarWidth: "none",
                msOverflowStyle: "none",
                scrollBehavior: "smooth",
              }}
            >
              {products.length > 0 ? (
                products.map((product, index) => (
                  <div key={product.id} className={`flex-shrink-0 ${getCardWidthClasses()} min-w-[150px] snap-start`}>
                    {/* Card con altura fija uniforme */}
                    <div className="bg-white !rounded-xl shadow-none hover:shadow-md transition-all duration-300 border border-gray-100 h-[320px] sm:h-[360px] flex flex-col overflow-hidden hover-elevate">
                      <div className="relative h-40 sm:h-48 flex items-center justify-center p-2 bg-white !rounded-t-xl flex-shrink-0">
                        <Image
                          src={getSafeImageUrl(product.image) || "/placeholder.svg"}
                          alt={product.name || "Producto"}
                          width={160}
                          height={160}
                          className="object-contain max-h-full max-w-full transition-transform hover:scale-105"
                          priority={index < 8}
                          loading={index < 8 ? "eager" : "lazy"}
                        />
                      </div>

                      <div className="p-3 flex flex-col flex-grow bg-white border-t border-gray-100 relative min-h-0">
                        <span className="text-xs text-gray-500 uppercase tracking-wider font-medium flex-shrink-0">
                          {product.brand}
                        </span>

                        {/* Título del producto con altura fija según pantalla */}
                        <div
                          className={`${screenSize === "small" ? "h-8" : "h-6"} mb-3 flex items-start relative flex-shrink-0`}
                        >
                          <h3
                            ref={(el) => (titleRefs.current[index] = el)}
                            className={`font-medium text-redfutura-blue text-sm sm:text-base ${getTitleLineClampClass()} leading-tight ${truncatedTitles[index] ? "cursor-help" : ""}`}
                            title={truncatedTitles[index] ? product.name : undefined}
                          >
                            {product.name}
                          </h3>

                          {/* Tooltip que aparece en hover SOLO si el título está truncado */}
                          {truncatedTitles[index] && (
                            <div className="absolute bottom-full left-0 mb-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 hover:opacity-100 focus:opacity-100 transition-opacity duration-200 pointer-events-none z-20 whitespace-normal max-w-xs">
                              {product.name}
                              <div className="absolute top-full left-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-800"></div>
                            </div>
                          )}
                        </div>

                        {/* Descripción con altura fija para 2 líneas siempre */}
                        <div className="h-8 mb-3 flex items-start flex-shrink-0">
                          {product.description ? (
                            <p className="text-gray-600 text-xs sm:text-sm line-clamp-2 leading-tight">
                              {product.description}
                            </p>
                          ) : (
                            <div className="h-full"></div>
                          )}
                        </div>

                        {/* Botón siempre al final */}
                        <div className="flex-shrink-0">
                          <button
                            onClick={() => handleProductConsult(product)}
                            className="bg-gray-100 hover:bg-gray-200 text-redfutura-blue font-medium py-1.5 px-3 !rounded-md border border-gray-200 transition-all duration-300 w-full text-center text-xs"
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
