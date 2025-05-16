"use client"

import { useEffect, useState, useCallback } from "react"
import Image from "next/image"
import { ProvidersService, type Provider } from "@/services/providers-service"

// Función para convertir URLs de Google Drive a un formato más confiable
function getProperGoogleDriveUrl(url: string): string {
  try {
    // Si no es una URL, devolver una imagen de respaldo
    if (!url || typeof url !== "string" || !url.includes("http")) {
      return "/proveedores/generic-logo-placeholder.png"
    }

    // Si ya es una URL de Google Drive con el formato correcto
    if (url.includes("drive.google.com/uc?export=view&id=")) {
      // Extraer el ID
      const id = url.split("id=")[1].split("&")[0]
      // Usar un formato alternativo que funciona mejor
      return `https://drive.google.com/thumbnail?id=${id}&sz=w1000`
    }

    // Si es una URL de Google Drive con otro formato
    if (url.includes("drive.google.com/file/d/")) {
      // Extraer el ID
      const id = url.split("/file/d/")[1].split("/")[0]
      // Usar un formato alternativo que funciona mejor
      return `https://drive.google.com/thumbnail?id=${id}&sz=w1000`
    }

    // Si es una URL de Google Drive con formato de compartir
    if (url.includes("drive.google.com/open?id=")) {
      // Extraer el ID
      const id = url.split("id=")[1].split("&")[0]
      // Usar un formato alternativo que funciona mejor
      return `https://drive.google.com/thumbnail?id=${id}&sz=w1000`
    }

    // Si no es una URL de Google Drive, devolverla tal cual
    return url
  } catch (error) {
    console.error("Error al procesar URL de Google Drive:", error)
    return "/proveedores/generic-logo-placeholder.png"
  }
}

export default function Providers() {
  const [providers, setProviders] = useState<Provider[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [imageErrors, setImageErrors] = useState<Record<number, boolean>>({})
  const [imageLoaded, setImageLoaded] = useState<Record<number, boolean>>({})

  // Cargar los datos de proveedores al montar el componente
  useEffect(() => {
    async function loadProviders() {
      try {
        setLoading(true)
        const data = await ProvidersService.getProviders()
        console.log("Proveedores cargados:", data)

        // Verificar y mostrar las URLs de los logos
        data.forEach((provider) => {
          console.log(`Proveedor ${provider.id} - ${provider.name}: Logo URL = ${provider.logo}`)

          // Probar la URL convertida
          if (provider.logo && provider.logo.includes("drive.google.com")) {
            const convertedUrl = getProperGoogleDriveUrl(provider.logo)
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

  // Manejar error de carga de imagen
  const handleImageError = useCallback((providerId: number) => {
    console.warn(`Error al cargar la imagen para el proveedor ID ${providerId}, usando imagen de respaldo`)
    setImageErrors((prev) => ({ ...prev, [providerId]: true }))
  }, [])

  // Manejar carga exitosa de imagen
  const handleImageLoad = useCallback((providerId: number) => {
    console.log(`Imagen cargada exitosamente para el proveedor ID ${providerId}`)
    setImageLoaded((prev) => ({ ...prev, [providerId]: true }))
  }, [])

  // Verificar si una URL es válida
  const isValidUrl = (url: string): boolean => {
    try {
      new URL(url)
      return true
    } catch (e) {
      return false
    }
  }

  // Mantener las importaciones y la lógica de carga de imágenes

  // Modificar el return para eliminar el nombre debajo del logo y simplificar la interfaz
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
            // Determinar la URL de la imagen
            let logoUrl = "/proveedores/generic-logo-placeholder.png"

            if (provider.logo && isValidUrl(provider.logo)) {
              // Si es una URL de Google Drive, convertirla a un formato más confiable
              if (provider.logo.includes("drive.google.com")) {
                logoUrl = getProperGoogleDriveUrl(provider.logo)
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
                    // Mostrar imagen de respaldo si hubo un error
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
                    // Intentar cargar la imagen original
                    <>
                      {/* Mostrar spinner mientras carga */}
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
                {/* Eliminado el nombre del proveedor */}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
