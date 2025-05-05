"use client"

import { useState, useEffect, useRef, lazy, Suspense } from "react"
import { ProductsService, type ProductCategory } from "@/services/products-service"
import { useContactModal } from "@/contexts/contact-modal-context"
import ProductCategories from "@/components/productos/product-categories"

// Importar ProductSection con lazy loading
const ProductSection = lazy(() => import("@/components/productos/product-section"))
// Importar Footer con lazy loading para asegurar que la estructura principal cargue rápido
const Footer = lazy(() => import("@/components/shared/footer"))

export default function ClientPage() {
  const [productCategories, setProductCategories] = useState<ProductCategory[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { openModal } = useContactModal()
  const productsLoaded = useRef(false)

  // Cargar datos de productos al montar el componente
  useEffect(() => {
    // Scroll to top on page load
    window.scrollTo(0, 0)

    async function loadProducts() {
      try {
        setLoading(true)

        // Load product categories from the service
        const categories = await ProductsService.getProductCategories()

        if (categories && categories.length > 0) {
          console.log(`Loaded ${categories.length} product categories`)
          setProductCategories(categories)
          productsLoaded.current = true

          // Verificar si hay un hash en la URL y desplazarse a esa sección
          // Usar setTimeout para dar tiempo a que se renderice la estructura
          if (window.location.hash) {
            const hash = window.location.hash.replace("#", "")
            // Usar un timeout más largo para asegurar que todo esté cargado
            setTimeout(() => {
              const element = document.getElementById(hash)
              if (element) {
                // Scroll simple sin efectos
                element.scrollIntoView({ behavior: "smooth", block: "start" })
              }
            }, 500)
          }
        } else {
          console.warn("No product categories found")
          setError("No se encontraron categorías de productos.")
        }

        setLoading(false)
      } catch (err) {
        console.error("Error al cargar los productos:", err)
        setError("No se pudieron cargar los productos. Por favor, intenta de nuevo más tarde.")
        setLoading(false)
      }
    }

    loadProducts()
  }, [])

  // Función para manejar el scroll al formulario de contacto
  const scrollToContact = () => {
    openModal()
  }

  // Simplificar el manejo de hash en la URL
  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash) {
      const hash = window.location.hash.replace("#", "")

      // Si el hash es "contacto", abrir el modal
      if (hash === "contacto") {
        openModal()
      }
    }
  }, [openModal]) // Eliminar productCategories como dependencia para evitar efectos secundarios

  const handleContactClick = (e) => {
    e.preventDefault()
    openModal()
  }

  return (
    <main>
      {/* Banner con la misma altura que integrantes y proveedores - CARGA RÁPIDA */}
      <div className="relative">
        {/* Fondo con degradado hacia abajo */}
        <div
          id="top"
          className="bg-gradient-to-b from-redfutura-blue to-redfutura-blue-light py-16"
          style={{ paddingBottom: "180px", position: "relative", zIndex: 1 }}
        >
          <div className="content-container mini-hero-content">
            <h1 className="text-4xl font-bold text-center mb-4 text-white">Nuestros Productos</h1>
            <p className="text-lg text-white text-center max-w-3xl mx-auto mb-6 opacity-90">
              Compará precios y encontrá el mejor proveedor
            </p>
            <div className="text-center">
              <a
                href="#"
                onClick={handleContactClick}
                className="inline-block bg-redfutura-red hover:bg-red-700 text-white py-2.5 px-6 rounded-md transition-colors text-base font-medium"
              >
                Quiero mejorar mis márgenes
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Categorías de productos debajo del banner - SIEMPRE CARGA RÁPIDO */}
      <div className="relative" style={{ marginTop: "-180px", zIndex: 2, position: "relative" }}>
        <div className="content-container py-20">
          <div className="bg-white rounded-xl overflow-hidden shadow-xl">
            <ProductCategories />
          </div>
        </div>
      </div>

      {/* Secciones de productos - CARGA DIFERIDA */}
      <div className="bg-gray-50 pt-8 pb-8">
        <div className="content-container">
          {loading ? (
            // Mostrar múltiples esqueletos para dar sensación de contenido
            <>
              <ProductSectionSkeleton />
              <ProductSectionSkeleton />
            </>
          ) : error ? (
            <div className="text-center py-20">
              <p className="text-red-500">{error}</p>
              <button
                onClick={() => window.location.reload()}
                className="mt-4 bg-redfutura-blue text-white px-4 py-2 rounded-md"
              >
                Reintentar
              </button>
            </div>
          ) : productCategories.length > 0 ? (
            productCategories.map((category) => (
              <Suspense key={category.id} fallback={<ProductSectionSkeleton />}>
                <ProductSection
                  title={category.title}
                  description={category.description}
                  products={category.products}
                  sectionId={category.id}
                  scrollToContact={scrollToContact}
                />
              </Suspense>
            ))
          ) : (
            <div className="text-center py-20">
              <p className="text-gray-500">No se encontraron categorías de productos.</p>
            </div>
          )}
        </div>
      </div>

      {/* Footer con carga diferida */}
      <Suspense fallback={<div className="h-40 bg-gray-50"></div>}>
        <Footer />
      </Suspense>
    </main>
  )
}

// Componente de esqueleto para secciones de productos en carga
const ProductSectionSkeleton = () => (
  <section className="pt-6 pb-12 border-t border-gray-200">
    <div className="animate-pulse mb-8">
      <div className="h-8 bg-gray-200 rounded w-1/4 mb-2"></div>
      <div className="h-4 bg-gray-200 rounded w-2/4"></div>
    </div>
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="bg-white rounded-lg overflow-hidden shadow-md border border-gray-100 h-64">
          <div className="h-36 bg-gray-200"></div>
          <div className="p-4">
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
            <div className="h-6 bg-gray-200 rounded w-3/4 mb-3"></div>
            <div className="h-8 bg-gray-200 rounded w-full"></div>
          </div>
        </div>
      ))}
    </div>
  </section>
)
