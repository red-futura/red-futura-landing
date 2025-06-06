"use client"

import { useEffect, useState, useCallback } from "react"
import Image from "next/image"
import { ProvidersService, type Provider } from "@/services/providers-service"
import { convertGoogleDriveUrl, isValidUrl } from "@/utils/image"

export default function Providers() {
  const [providers, setProviders] = useState<Provider[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [imageErrors, setImageErrors] = useState<Record<number, boolean>>({})
  const [imageLoaded, setImageLoaded] = useState<Record<number, boolean>>({})

  useEffect(() => {
    async function loadProviders() {
      try {
        setLoading(true)
        const data = await ProvidersService.getProviders()
        console.log("Proveedores cargados:", data)

        data.forEach((provider) => {
          console.log(`Proveedor ${provider.id} - ${provider.name}: Logo URL = ${provider.logo}`)

          if (provider.logo && provider.logo.includes("drive.google.com")) {
            const convertedUrl = convertGoogleDriveUrl(provider.logo)
            console.log(`URL convertida: ${convertedUrl}`)
          }
        })

        setProviders(data)
        setLoading(false)
      } catch (err) {
        console.error("Error al cargar los proveedores:", err)
        setError("No se pudieron cargar los datos de proveedores.")
        setLoading(false)
      }
    }

    loadProviders()
  }, [])

  const handleImageError = useCallback((providerId: number) => {
    console.warn(`Error al cargar la imagen para el proveedor ID ${providerId}, usando imagen de respaldo`)
    setImageErrors((prev) => ({ ...prev, [providerId]: true }))
  }, [])

  const handleImageLoad = useCallback((providerId: number) => {
    console.log(`Imagen cargada exitosamente para el proveedor ID ${providerId}`)
    setImageLoaded((prev) => ({ ...prev, [providerId]: true }))
  }, [])

  return (
    <div className="content-container bg-white rounded-lg p-6 shadow-md">
      {loading ? (
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-redfutura-blue"></div>
        </div>
      ) : error ? (
        <div className="bg-red-50 border border-red-200 rounded-md p-4 text-center">
          <p className="text-red-700">{error}</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {providers.map((provider) => {
            let logoUrl = "/proveedores/generic-logo-placeholder.png"

            if (provider.logo && isValidUrl(provider.logo)) {
              if (provider.logo.includes("drive.google.com")) {
                logoUrl = convertGoogleDriveUrl(provider.logo)
              } else {
                logoUrl = provider.logo
              }
            }

            return (
              <div
                key={provider.id}
                className="bg-white rounded-lg p-4 flex flex-col items-center justify-center h-auto border border-gray-100"
                title={`${provider.name}${provider.brands ? ` - ${provider.brands}` : ""}`}
              >
                <div className="flex items-center justify-center w-24 h-24 relative">
                  {imageErrors[provider.id] ? (
                    <Image
                      src="/proveedores/generic-logo-placeholder.png"
                      alt={`Logo de ${provider.name}`}
                      width={100}
                      height={50}
                      className="object-contain max-w-full max-h-full"
                      style={{ width: "auto", height: "auto" }}
                      priority
                      unoptimized={true}
                    />
                  ) : (
                    <>
                      {!imageLoaded[provider.id] && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-6 h-6 border-2 border-gray-200 border-t-redfutura-blue rounded-full animate-spin"></div>
                        </div>
                      )}
                      <Image
                        src={logoUrl || "/proveedores/generic-logo-placeholder.png"}
                        alt={`Logo de ${provider.name}`}
                        width={100}
                        height={50}
                        className={`object-contain max-w-full max-h-full transition-opacity duration-300 ${
                          imageLoaded[provider.id] ? "opacity-100" : "opacity-0"
                        }`}
                        style={{ width: "auto", height: "auto" }}
                        onError={() => handleImageError(provider.id)}
                        onLoad={() => handleImageLoad(provider.id)}
                        unoptimized={true}
                        priority
                      />
                    </>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
