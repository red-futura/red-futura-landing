"use client"

import { useState, useEffect } from "react"
import { ProvidersService, type Provider } from "@/services/providers-service"
import OptimizedImage from "@/components/shared/optimized-image"
import { useContactModal } from "@/contexts/contact-modal-context"

export default function Providers() {
  const [providers, setProviders] = useState<Provider[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)
  const { openModal } = useContactModal()

  // Asegurar que el componente esté montado en el cliente
  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    async function loadProviders() {
      try {
        setLoading(true)
        setError(null)
        const providersData = await ProvidersService.getProviders()

        if (Array.isArray(providersData)) {
          setProviders(providersData)
        } else {
          setProviders([])
          setError("No se encontraron proveedores.")
        }
      } catch (err) {
        console.error("Error al cargar proveedores:", err)
        setProviders([])
        setError("Error al cargar los proveedores. Por favor, intenta de nuevo más tarde.")
      } finally {
        setLoading(false)
      }
    }

    loadProviders()
  }, [mounted])

  // No renderizar hasta que el componente esté montado
  if (!mounted) {
    return (
      <div className="py-16">
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-redfutura-blue"></div>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="py-16">
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-redfutura-blue"></div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="py-16">
        <div className="text-center py-12">
          <p className="text-red-500 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-redfutura-blue text-white px-4 py-2 rounded-md shadow-sm hover:shadow-lg transition-all duration-300"
          >
            Reintentar
          </button>
        </div>
      </div>
    )
  }

  const safeProviders = Array.isArray(providers) ? providers : []

  if (safeProviders.length === 0) {
    return (
      <div className="py-16">
        <div className="text-center py-12">
          <p className="text-gray-500">No se encontraron proveedores.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-redfutura-blue mb-4">Nuestros Proveedores</h2>
        <p className="text-gray-600 max-w-3xl mx-auto">
          Trabajamos con las mejores marcas y proveedores para ofrecerte productos de calidad a precios competitivos.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {safeProviders.map((provider) => (
          <div
            key={provider.id}
            className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 p-6"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-24 h-24 mb-4 relative">
                <OptimizedImage
                  src={provider.logo || "/placeholder.svg?height=96&width=96&text=Logo"}
                  alt={`Logo de ${provider.name || "Proveedor"}`}
                  fill
                  className="object-contain"
                  containerClassName="h-full w-full"
                  sizes="96px"
                  quality={75}
                />
              </div>
              <h3 className="text-lg font-bold text-redfutura-blue mb-2">{provider.name || "Proveedor"}</h3>
              {provider.brands && <p className="text-sm text-gray-600 mb-4">{provider.brands}</p>}
              <button
                onClick={openModal}
                className="bg-redfutura-red hover:bg-redfutura-red-dark text-white py-2 px-4 rounded-md transition-colors w-full text-sm font-medium"
              >
                Consultar productos
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
