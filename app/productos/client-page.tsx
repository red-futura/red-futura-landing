"use client"

import { useState, useEffect } from "react"
import { ProductsService, type ProductCategory } from "@/services/products-service"
import { useContactModal } from "@/contexts/contact-modal-context"
import ProductCategories from "@/components/productos/product-categories"
import ProductSection from "@/components/productos/product-section"
import TrackedCTAButton from "@/components/shared/tracked-cta-button"

export default function ClientPage() {
  const [productCategories, setProductCategories] = useState<ProductCategory[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)
  const { openModal } = useContactModal()

  // Asegurar que el componente esté montado en el cliente
  useEffect(() => {
    setMounted(true)
  }, [])

  // Cargar datos de productos al montar el componente
  useEffect(() => {
    if (!mounted) return

    // Scroll to top on page load
    window.scrollTo(0, 0)

    async function loadProducts() {
      try {
        setLoading(true)
        setError(null)

        const categories = await ProductsService.getProductCategories()

        if (Array.isArray(categories) && categories.length > 0) {
          console.log(`Loaded ${categories.length} product categories`)
          console.log("Categories data:", categories)
          categories.forEach((cat, index) => {
            console.log(`Category ${index}:`, {
              id: cat.id,
              title: cat.title,
              productsCount: cat.products?.length || 0,
              firstProduct: cat.products?.[0],
            })
          })
          setProductCategories(categories)
          console.log("State updated with categories:", categories.length)

          // Verificar si hay un hash en la URL y desplazarse a esa sección
          if (typeof window !== "undefined" && window.location.hash) {
            const hash = window.location.hash.replace("#", "")
            setTimeout(() => {
              const element = document.getElementById(hash)
              if (element) {
                element.scrollIntoView({ behavior: "smooth", block: "start" })
              }
            }, 500)
          }
        } else {
          console.warn("No product categories found")
          setProductCategories([])
          setError("No se encontraron categorías de productos.")
        }
      } catch (err) {
        console.error("Error al cargar los productos:", err)
        console.error("Error details:", {
          message: err.message,
          stack: err.stack,
          name: err.name,
        })
        setProductCategories([])
        setError("No se pudieron cargar los productos. Por favor, intenta de nuevo más tarde.")
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [mounted])

  // No renderizar hasta que el componente esté montado
  if (!mounted) {
    return (
      <main>
        <div className="relative">
          <div
            id="top"
            className="bg-gradient-to-b from-redfutura-blue to-redfutura-blue-light py-8 sm:py-16"
            style={{ paddingBottom: "140px", position: "relative", zIndex: 1 }}
          >
            <div className="content-container mini-hero-content">
              <div className="pt-4 sm:pt-0">
                <h1 className="text-3xl sm:text-4xl font-bold text-center mb-4 sm:mb-4 text-white">
                  Nuestros Productos
                </h1>
                <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-6">
                  <p className="text-base sm:text-lg text-white text-center max-w-3xl mx-auto mb-6 sm:mb-6 opacity-90">
                    Busca productos, compará precios y encontrá el mejor proveedor!
                  </p>
                </div>
                <div className="text-center">
                  <div className="bg-redfutura-red text-white font-medium py-3 sm:py-3 px-8 sm:px-8 rounded-md shadow-sm inline-block text-lg sm:text-base">
                    Quiero mejorar mis márgenes
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="relative" style={{ marginTop: "-140px", zIndex: 2, position: "relative" }}>
            <div className="content-container py-12 sm:py-20">
              <div className="bg-white rounded-xl overflow-hidden shadow-xl">
                <div className="py-8">
                  <div className="flex justify-center items-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-redfutura-blue"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-gray-50 py-8">
          <div className="content-container">
            <div className="flex justify-center items-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-redfutura-blue"></div>
            </div>
          </div>
        </div>
      </main>
    )
  }

  // Asegurar que productCategories sea siempre un array
  const safeProductCategories = Array.isArray(productCategories) ? productCategories : []

  return (
    <main>
      {/* Mini Hero */}
      <div className="relative">
        {/* Fondo con degradado hacia abajo */}
        <div
          id="top"
          className="bg-gradient-to-b from-redfutura-blue to-redfutura-blue-light py-8 sm:py-16"
          style={{ paddingBottom: "140px", position: "relative", zIndex: 1 }}
        >
          <div className="content-container mini-hero-content">
            {/* Añadimos padding-top adicional en móvil para bajar el contenido un 10% */}
            <div className="pt-4 sm:pt-0">
              <h1 className="text-3xl sm:text-4xl font-bold text-center mb-4 sm:mb-4 text-white">Nuestros Productos</h1>
              {/* Reemplazo del texto del párrafo */}
              <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-6">
                <p className="text-base sm:text-lg text-white text-center max-w-3xl mx-auto mb-6 sm:mb-6 opacity-90">
                  Busca productos, compará precios y encontrá el mejor proveedor!
                </p>
              </div>
              <div className="text-center">
                <TrackedCTAButton
                  ctaType="mini_hero"
                  location="productos_page"
                  className="bg-redfutura-red hover:bg-redfutura-red-dark text-white font-medium py-3 px-6 sm:py-3 sm:px-8 rounded-md shadow-sm hover:shadow-lg transition-all duration-300 inline-block text-sm sm:text-base"
                >
                  Quiero mejorar mis márgenes
                </TrackedCTAButton>
              </div>
            </div>
          </div>
        </div>

        {/* Componente de productos por encima - CON CARGA DIFERIDA */}
        <div className="relative" style={{ marginTop: "-140px", zIndex: 2, position: "relative" }}>
          <div className="content-container py-12 sm:py-20">
            <div className="bg-white rounded-xl overflow-hidden shadow-xl">
              <ProductCategories />
            </div>
          </div>
        </div>
      </div>

      {/* Secciones de productos */}
      <div className="bg-gray-50 py-6">
        <div className="content-container">
          {loading ? (
            <div className="flex justify-center items-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-redfutura-blue"></div>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-red-500">{error}</p>
              <button
                onClick={() => window.location.reload()}
                className="mt-4 bg-redfutura-blue text-white px-4 py-2 rounded-md shadow-sm hover:shadow-lg transition-all duration-300"
              >
                Reintentar
              </button>
            </div>
          ) : safeProductCategories.length > 0 ? (
            safeProductCategories.map((category) => (
              <ProductSection
                key={category.id}
                title={category.title}
                description={category.description}
                products={Array.isArray(category.products) ? category.products : []}
                sectionId={category.id}
              />
            ))
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500">No se encontraron categorías de productos.</p>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
