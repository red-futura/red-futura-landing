"use client"

import { useEffect, lazy, Suspense } from "react"
import { useContactModal } from "@/contexts/contact-modal-context"
import TrackedCTAButton from "@/components/shared/tracked-cta-button"

// Importar LocationMap con lazy loading
const LocationMap = lazy(() => import("@/components/integrantes/location-map"))

// Componente de esqueleto para el mapa en carga
const MapSkeleton = () => (
  <div className="bg-white rounded-lg shadow-md overflow-hidden">
    <div className="p-4 bg-gray-50 border-b">
      <div className="animate-pulse flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="relative flex-grow">
          <div className="w-full h-10 bg-gray-200 rounded-md"></div>
        </div>
        <div className="relative lg:w-64">
          <div className="w-full h-10 bg-gray-200 rounded-md"></div>
        </div>
        <div className="flex rounded-md shadow-sm flex-shrink-0">
          <div className="w-24 h-10 bg-gray-200 rounded-l-md"></div>
          <div className="w-24 h-10 bg-gray-200 rounded-r-md"></div>
        </div>
      </div>
    </div>
    <div className="h-[500px] bg-gray-100 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-redfutura-blue mx-auto"></div>
        <p className="mt-4 text-gray-500">Cargando mapa...</p>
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
                Nuestros Integrantes
              </h1>
              <p className="text-base sm:text-lg text-white text-center max-w-3xl mx-auto mb-4 sm:mb-6 opacity-90">
                Sumate y potenciá tu negocio junto a colegas de todo el país!
              </p>
              <div className="text-center">
                <TrackedCTAButton
                  ctaType="mini_hero"
                  location="integrantes_page"
                  className="bg-redfutura-red hover:bg-redfutura-red-dark text-white font-medium py-2 px-6 sm:py-3 sm:px-8 rounded-md shadow-sm hover:shadow-lg transition-all duration-300 inline-block text-sm sm:text-base"
                >
                  Quiero potenciar mi negocio
                </TrackedCTAButton>
              </div>
            </div>
          </div>
        </div>

        {/* Componente del mapa por encima - CON CARGA DIFERIDA */}
        <div className="relative" style={{ marginTop: "-160px", zIndex: 2, position: "relative" }}>
          <div className="content-container py-16 sm:py-20">
            <div className="bg-white rounded-xl overflow-hidden shadow-xl">
              <Suspense fallback={<MapSkeleton />}>
                <LocationMap />
              </Suspense>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
