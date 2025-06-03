"use client"

import { useEffect, lazy, Suspense } from "react"
import { useContactModal } from "@/contexts/contact-modal-context"
import TrackedCTAButton from "@/components/shared/tracked-cta-button"

// Importar Providers con lazy loading
const Providers = lazy(() => import("@/components/proveedores/providers"))

// Componente de esqueleto para proveedores en carga
const ProvidersSkeleton = () => (
  <div className="bg-white rounded-lg p-6 shadow-md">
    <div className="animate-pulse">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="bg-white rounded-lg p-4 flex flex-col items-center justify-center h-auto border border-gray-100"
          >
            <div className="flex items-center justify-center w-24 h-24 relative">
              <div className="w-20 h-20 bg-gray-200 rounded"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
)

export default function ClientPage() {
  const { openModal } = useContactModal()

  // Asegurar que la página se cargue desde el inicio
  useEffect(() => {
    // Scroll to top on page load
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      {/* Esta sección debe cargar muy rápido */}
      <div className="relative">
        {/* Fondo con degradado hacia abajo */}
        <div
          id="top"
          className="bg-gradient-to-b from-redfutura-blue to-redfutura-blue-light py-10 sm:py-16"
          style={{ paddingBottom: "160px", position: "relative", zIndex: 1 }}
        >
          <div className="content-container mini-hero-content">
            {/* Añadimos padding-top adicional en móvil para bajar el contenido un 10% */}
            <div className="pt-4 sm:pt-0">
              <h1 className="text-3xl sm:text-4xl font-bold text-center mb-3 sm:mb-4 text-white">
                Nuestros Proveedores
              </h1>
              <p className="text-base sm:text-lg text-white text-center max-w-3xl mx-auto mb-4 sm:mb-6 opacity-90">
                Trabajamos con las marcas líderes de Argentina para ofrecerte lo mejor.
              </p>
              <div className="text-center">
                <TrackedCTAButton
                  ctaType="mini_hero"
                  location="proveedores_page"
                  className="bg-redfutura-red hover:bg-redfutura-red-dark text-white font-medium py-3 sm:py-3 px-8 sm:px-8 rounded-md shadow-sm hover:shadow-lg transition-all duration-300 inline-block text-lg sm:text-base"
                >
                  Quiero comprar directo
                </TrackedCTAButton>
              </div>
            </div>
          </div>
        </div>

        {/* Componente de proveedores por encima - CON CARGA DIFERIDA */}
        <div className="relative" style={{ marginTop: "-160px", zIndex: 2, position: "relative" }}>
          <div className="content-container py-16 sm:py-20">
            <div className="bg-white rounded-xl overflow-hidden shadow-xl">
              <Suspense fallback={<ProvidersSkeleton />}>
                <Providers />
              </Suspense>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
