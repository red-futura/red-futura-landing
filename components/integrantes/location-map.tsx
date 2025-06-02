"use client"

import { useState, useEffect } from "react"
import {
  getLocationsFromCSV,
  getUniqueProvinces,
  filterLocations,
  type LocationData,
} from "@/services/location-service"

// API key de Google Maps
const GOOGLE_MAPS_API_KEY = "AIzaSyBRCimuFulGqhb7dGbUVSo3GpHyceW7nCo"

// Estilo del contenedor del mapa
const mapContainerStyle = {
  width: "100%",
  height: "500px",
}

// Centro inicial del mapa (Argentina)
const center = {
  lat: -38.416097,
  lng: -63.616672,
}

// Tipo de vista (mapa o lista)
type ViewType = "map" | "list"

// Opciones para cargar la API de Google Maps
const googleMapsLibraries: ("places" | "drawing" | "geometry" | "localContext" | "visualization")[] = []

// Declare google variable
declare global {
  interface Window {
    google: any
    searchTimeout: any
  }
}

// Datos de respaldo para asegurar que siempre haya al menos un marcador
const fallbackLocations: LocationData[] = [
  {
    id: 1,
    nombre: "Red Futura Buenos Aires",
    direccion: "Av. Corrientes 1234",
    localidad: "CABA",
    provincia: "Buenos Aires",
    telefono: "011-4567-8901",
    email: "buenosaires@redfutura.com",
    latitud: -34.6037,
    longitud: -58.3816,
  },
  {
    id: 2,
    nombre: "Red Futura Córdoba",
    direccion: "Av. Colón 567",
    localidad: "Córdoba",
    provincia: "Córdoba",
    telefono: "0351-123-4567",
    email: "cordoba@redfutura.com",
    latitud: -31.4201,
    longitud: -64.1888,
  },
  {
    id: 3,
    nombre: "Red Futura Mendoza",
    direccion: "Av. San Martín 890",
    localidad: "Mendoza",
    provincia: "Mendoza",
    telefono: "0261-987-6543",
    email: "mendoza@redfutura.com",
    latitud: -32.8908,
    longitud: -68.8272,
  },
]

export default function LocationMap() {
  const [locations, setLocations] = useState<LocationData[]>([])
  const [filteredLocations, setFilteredLocations] = useState<LocationData[]>([])
  const [provinces, setProvinces] = useState<string[]>([])
  const [selectedProvince, setSelectedProvince] = useState<string>("")
  const [searchTerm, setSearchTerm] = useState<string>("")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)

  // Asegurar que el componente esté montado en el cliente
  useEffect(() => {
    setMounted(true)
  }, [])

  // Cargar datos de ubicaciones
  useEffect(() => {
    if (!mounted) return

    async function loadLocations() {
      try {
        setLoading(true)
        setError(null)
        const locationsData = await getLocationsFromCSV()

        if (Array.isArray(locationsData)) {
          setLocations(locationsData)
          setFilteredLocations(locationsData)
          setProvinces(getUniqueProvinces(locationsData))
        } else {
          setLocations([])
          setFilteredLocations([])
          setProvinces([])
          setError("No se encontraron ubicaciones.")
        }
      } catch (err) {
        console.error("Error al cargar ubicaciones:", err)
        setLocations([])
        setFilteredLocations([])
        setProvinces([])
        setError("Error al cargar las ubicaciones. Por favor, intenta de nuevo más tarde.")
      } finally {
        setLoading(false)
      }
    }

    loadLocations()
  }, [mounted])

  // Filtrar ubicaciones cuando cambian los filtros
  useEffect(() => {
    if (Array.isArray(locations)) {
      const filtered = filterLocations(locations, selectedProvince, searchTerm)
      setFilteredLocations(Array.isArray(filtered) ? filtered : [])
    }
  }, [locations, selectedProvince, searchTerm])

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

  const safeFilteredLocations = Array.isArray(filteredLocations) ? filteredLocations : []
  const safeProvinces = Array.isArray(provinces) ? provinces : []

  return (
    <div className="py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-redfutura-blue mb-4">Nuestros Integrantes</h2>
        <p className="text-gray-600 max-w-3xl mx-auto">
          Encuentra los comercios integrantes de Red Futura cerca de ti. Más de 140 comercios en todo el país.
        </p>
      </div>

      {/* Filtros */}
      <div className="mb-8 flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Buscar por nombre o ciudad..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-redfutura-blue focus:border-transparent"
          />
        </div>
        <div className="sm:w-48">
          <select
            value={selectedProvince}
            onChange={(e) => setSelectedProvince(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-redfutura-blue focus:border-transparent bg-white"
          >
            <option value="">Todas las provincias</option>
            {safeProvinces.map((province) => (
              <option key={province} value={province}>
                {province}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Lista de ubicaciones */}
      {safeFilteredLocations.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500">No se encontraron ubicaciones que coincidan con tu búsqueda.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {safeFilteredLocations.map((location) => (
            <div
              key={location.id}
              className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 p-6"
            >
              <h3 className="text-lg font-bold text-redfutura-blue mb-2">{location.nombre || "Sin nombre"}</h3>
              <div className="space-y-2 text-sm text-gray-600">
                {location.direccion && (
                  <p>
                    <span className="font-medium">Dirección:</span> {location.direccion}
                  </p>
                )}
                {location.localidad && (
                  <p>
                    <span className="font-medium">Localidad:</span> {location.localidad}
                  </p>
                )}
                {location.provincia && (
                  <p>
                    <span className="font-medium">Provincia:</span> {location.provincia}
                  </p>
                )}
                {location.telefono && (
                  <p>
                    <span className="font-medium">Teléfono:</span> {location.telefono}
                  </p>
                )}
                {location.email && (
                  <p>
                    <span className="font-medium">Email:</span> {location.email}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="text-center mt-8">
        <p className="text-gray-600">
          Total de integrantes: <span className="font-bold text-redfutura-blue">{safeFilteredLocations.length}</span>
        </p>
      </div>
    </div>
  )
}
