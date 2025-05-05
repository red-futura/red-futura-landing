"use client"

import type React from "react"

import { useState, useRef, useEffect, useCallback } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useRouter } from "next/navigation"
import { useContactModal } from "@/contexts/contact-modal-context"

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
  scrollToContact?: () => void
}

// Imagen de fallback para usar cuando no hay imagen disponible
const FALLBACK_IMAGE = "/placeholder.svg?height=200&width=200"

export default function ProductSection({ title, description, products = [], sectionId }: ProductSectionProps) {
  const [screenSize, setScreenSize] = useState("lg")
  const carouselRef = useRef<HTMLDivElement>(null)
  const [scrollPosition, setScrollPosition] = useState(0)
  const [maxScroll, setMaxScroll] = useState(0)
  const router = useRouter()
  const { openModal } = useContactModal()
  const sectionRef = useRef<HTMLElement>(null)

  // Detectar tamaño de pantalla
  useEffect(() => {
    const checkScreenSize = () => {
      if (window.innerWidth < 640) {
        setScreenSize("sm")
      } else if (window.innerWidth < 1024) {
        setScreenSize("md")
      } else {
        setScreenSize("lg")
      }
    }

    checkScreenSize()
    window.addEventListener("resize", checkScreenSize)

    return () => {
      window.removeEventListener("resize", checkScreenSize)
    }
  }, [])

  // Calcular el máximo scroll cuando cambia el tamaño de la pantalla
  useEffect(() => {
    if (carouselRef.current) {
      setMaxScroll(carouselRef.current.scrollWidth - carouselRef.current.clientWidth)
    }
  }, [screenSize, products])

  // Actualizar la posición de scroll cuando cambia
  const handleScroll = useCallback(() => {
    if (carouselRef.current) {
      setScrollPosition(carouselRef.current.scrollLeft)
    }
  }, [])

  useEffect(() => {
    const carousel = carouselRef.current
    if (carousel) {
      carousel.addEventListener("scroll", handleScroll)
      return () => carousel.removeEventListener("scroll", handleScroll)
    }
  }, [handleScroll])

  // Navegar a la izquierda
  const scrollLeft = useCallback(() => {
    if (carouselRef.current) {
      const itemWidth = carouselRef.current.querySelector(".product-card")?.clientWidth || 0
      const gap = 16 // gap entre items
      const scrollAmount = itemWidth + gap
      carouselRef.current.scrollBy({ left: -scrollAmount, behavior: "smooth" })
    }
  }, [])

  // Navegar a la derecha
  const scrollRight = useCallback(() => {
    if (carouselRef.current) {
      const itemWidth = carouselRef.current.querySelector(".product-card")?.clientWidth || 0
      const gap = 16 // gap entre items
      const scrollAmount = itemWidth + gap
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" })
    }
  }, [])

  // Manejar clic en el botón de contacto
  const handleContactClick = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault()
      e.stopPropagation() // Detener la propagación del evento

      // Abrir el modal directamente
      openModal()

      // Evitar cualquier navegación o comportamiento adicional
      return false
    },
    [openModal],
  )

  // Función para obtener una URL de imagen segura
  const getSafeImageUrl = (imageUrl: string | undefined | null): string => {
    // Si la URL es undefined, null o una cadena vacía, devolver la imagen de fallback
    if (!imageUrl || imageUrl.trim() === "") {
      return FALLBACK_IMAGE
    }
    return imageUrl
  }

  return (
    <section className="pt-6 pb-12 border-t border-gray-200" id={sectionId} ref={sectionRef} data-section-title={title}>
      <div className="content-container mb-8">
        <h2 className="text-2xl font-bold text-redfutura-blue section-title-anchor">{title}</h2>
        <p className="text-gray-600 mt-1">{description}</p>
      </div>

      <div className="relative">
        {/* Controles de navegación */}
        <button
          onClick={scrollLeft}
          className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white rounded-full p-2 shadow-md z-10 ${
            scrollPosition <= 0 ? "opacity-50 cursor-not-allowed" : "opacity-100"
          }`}
          disabled={scrollPosition <= 0}
          aria-label="Productos anteriores"
        >
          <ChevronLeft className="h-5 w-5 text-redfutura-blue" />
        </button>

        <button
          onClick={scrollRight}
          className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white rounded-full p-2 shadow-md z-10 ${
            scrollPosition >= maxScroll ? "opacity-50 cursor-not-allowed" : "opacity-100"
          }`}
          disabled={scrollPosition >= maxScroll}
          aria-label="Productos siguientes"
        >
          <ChevronRight className="h-5 w-5 text-redfutura-blue" />
        </button>

        {/* Carrusel de productos */}
        <div
          ref={carouselRef}
          className="flex overflow-x-auto scrollbar-hide gap-4 pb-4"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {products.length > 0 ? (
            products.map((product) => (
              <div
                key={product.id}
                className={`product-card flex-shrink-0 ${
                  screenSize === "sm"
                    ? "w-[calc(50%-8px)]"
                    : screenSize === "md"
                      ? "w-[calc(33.333%-12px)]"
                      : "w-[calc(25%-12px)]"
                }`}
              >
                <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100 group h-full flex flex-col">
                  <div className="relative h-36 sm:h-48">
                    <Image
                      src={getSafeImageUrl(product.image) || "/placeholder.svg"}
                      alt={product.name || "Producto"}
                      fill
                      className="object-contain p-2 transition-transform group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3 sm:p-4 flex flex-col flex-grow">
                    <span className="text-xs text-gray-500 uppercase tracking-wider">{product.brand}</span>
                    <h3 className="font-medium text-redfutura-blue mb-1 text-sm sm:text-base">{product.name}</h3>
                    {product.description && (
                      <p className="text-gray-600 text-xs sm:text-sm mb-2 sm:mb-4 flex-grow">{product.description}</p>
                    )}
                    <div className="mt-auto">
                      <a
                        href="#"
                        onClick={handleContactClick}
                        className="bg-redfutura-red hover:bg-red-700 text-white py-1 sm:py-2 px-2 sm:px-3 rounded-md transition-colors w-full text-center text-xs sm:text-sm inline-block"
                      >
                        Consultar
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="w-full py-8 text-center text-gray-500">No hay productos disponibles en esta categoría.</div>
          )}
        </div>
      </div>
    </section>
  )
}
