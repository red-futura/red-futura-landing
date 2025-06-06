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
  const [currentIndex, setCurrentIndex] = useState(0)
  const [screenSize, setScreenSize] = useState("large")
  const { openModal } = useContactModal()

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

  useEffect(() => {
    setCanScrollLeft(currentIndex > 0)
    setCanScrollRight(currentIndex < products.length - visibleCards)
  }, [currentIndex, products.length, visibleCards])

  useEffect(() => {
    setCurrentIndex(0)

    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollLeft = 0
    }
  }, [products, visibleCards])

  const scrollLeft = () => {
    if (currentIndex > 0) {
      const newIndex = currentIndex - 1
      setCurrentIndex(newIndex)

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
    if (currentIndex < products.length - visibleCards) {
      const newIndex = currentIndex + 1
      setCurrentIndex(newIndex)

      if (scrollContainerRef.current) {
        const cards = Array.from(scrollContainerRef.current.children)
        if (cards.length > newIndex) {
          const targetCard = cards[newIndex] as HTMLElement
          scrollContainerRef.current.scrollLeft = targetCard.offsetLeft
        }
      }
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
        <button
          onClick={scrollLeft}
          className={`absolute left-1 top-1/2 -translate-y-1/2 z-10 bg-white !rounded-full p-2 shadow-md hover:bg-gray-50 transition-all ${
            canScrollLeft ? "opacity-100" : "opacity-50 cursor-not-allowed"
          }`}
          disabled={!canScrollLeft}
          aria-label="Ver producto anterior"
        >
          <ChevronLeft className="h-5 w-5 text-redfutura-blue" />
        </button>

        <button
          onClick={scrollRight}
          className={`absolute right-1 top-1/2 -translate-y-1/2 z-10 bg-white !rounded-full p-2 shadow-md hover:bg-gray-50 transition-all ${
            canScrollRight ? "opacity-100" : "opacity-50 cursor-not-allowed"
          }`}
          disabled={!canScrollRight}
          aria-label="Ver siguiente producto"
        >
          <ChevronRight className="h-5 w-5 text-redfutura-blue" />
        </button>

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
              {products.length > 0 ? (
                products.map((product, index) => (
                  <div
                    key={product.id}
                    className={`flex-shrink-0 ${index > 0 ? "ml-4" : ""} ${getCardWidthClasses()} min-w-[150px]`}
                  >
                    <div className="bg-white !rounded-xl shadow-none hover:shadow-md transition-all duration-300 border border-gray-100 h-full flex flex-col overflow-hidden hover-elevate">
                      <div className="relative h-40 sm:h-48 flex items-center justify-center p-2 bg-white !rounded-t-xl">
                        <Image
                          src={getSafeImageUrl(product.image) || "/placeholder.svg"}
                          alt={product.name || "Producto"}
                          width={160}
                          height={160}
                          className="object-contain max-h-full max-w-full transition-transform hover:scale-105"
                        />
                      </div>

                      <div className="p-3 flex flex-col flex-grow bg-white border-t border-gray-100">
                        <span className="text-xs text-gray-500 uppercase tracking-wider font-medium">
                          {product.brand}
                        </span>
                        <h3
                          className={`font-medium text-redfutura-blue mb-2 text-sm sm:text-base overflow-hidden text-ellipsis ${
                            screenSize === "small" ? "line-clamp-2 whitespace-normal" : "line-clamp-1 whitespace-nowrap"
                          }`}
                        >
                          {product.name}
                        </h3>

                        <div
                          className={`${screenSize === "small" ? "min-h-[2rem]" : "min-h-[2.5rem]"} sm:min-h-[3rem] mb-3`}
                        >
                          {product.description ? (
                            <p className="text-gray-600 text-xs sm:text-sm line-clamp-2">{product.description}</p>
                          ) : (
                            <div className="h-full"></div>
                          )}
                        </div>

                        <div className="mt-auto">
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
