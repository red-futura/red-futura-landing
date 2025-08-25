"use client"

import { useEffect, useState, useCallback, useMemo } from "react"
import { GoogleMap, useJsApiLoader, Marker, InfoWindow } from "@react-google-maps/api"
import { Search, MapPin, Phone, Mail, ExternalLink } from "lucide-react"
import { getLocations, type Location } from "@/services/location-service"

const googleMapsLibraries: ("places" | "geometry" | "drawing" | "visualization")[] = []

const mapContainerStyle = {
  width: "100%",
  height: "600px",
}

const center = {
  lat: -34.6118,
  lng: -58.396,
}

const mapOptions = {
  disableDefaultUI: false,
  zoomControl: true,
  streetViewControl: false,
  mapTypeControl: false,
  fullscreenControl: true,
}

interface LocationMapProps {
  className?: string
}

export default function LocationMap({ className = "" }: LocationMapProps) {
  const [apiKey, setApiKey] = useState<string | null>(null)
  const [apiKeyLoading, setApiKeyLoading] = useState(true)
  const [apiKeyError, setApiKeyError] = useState<string | null>(null)

  // Fetch API key from server
  useEffect(() => {
    const fetchApiKey = async () => {
      try {
        const response = await fetch("/api/maps-config")
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`)
        }
        const data = await response.json()
        if (data.apiKey) {
          setApiKey(data.apiKey)
        } else {
          throw new Error("API key no disponible en la respuesta")
        }
      } catch (error) {
        console.error("Error fetching Maps API key:", error)
        setApiKeyError(error instanceof Error ? error.message : "Error desconocido")
      } finally {
        setApiKeyLoading(false)
      }
    }

    fetchApiKey()
  }, [])

  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: apiKey || "",
    libraries: googleMapsLibraries,
  })

  const [locations, setLocations] = useState<Location[]>([])
  const [filteredLocations, setFilteredLocations] = useState<Location[]>([])
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedProvince, setSelectedProvince] = useState<string>("all")
  const [isLoading, setIsLoading] = useState(true)

  // Cargar ubicaciones
  useEffect(() => {
    const loadLocations = async () => {
      try {
        const data = await getLocations()
        setLocations(data)
        setFilteredLocations(data)
      } catch (error) {
        console.error("Error cargando ubicaciones:", error)
      } finally {
        setIsLoading(false)
      }
    }

    loadLocations()
  }, [])

  // Obtener provincias únicas
  const provinces = useMemo(() => {
    const uniqueProvinces = Array.from(new Set(locations.map((loc) => loc.provincia)))
    return uniqueProvinces.sort()
  }, [locations])

  // Filtrar ubicaciones
  const filterLocations = useCallback(() => {
    let filtered = locations

    // Filtrar por provincia
    if (selectedProvince !== "all") {
      filtered = filtered.filter((loc) => loc.provincia === selectedProvince)
    }

    // Filtrar por término de búsqueda
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase().trim()
      filtered = filtered.filter(
        (loc) =>
          loc.nombre.toLowerCase().includes(term) ||
          loc.direccion.toLowerCase().includes(term) ||
          loc.provincia.toLowerCase().includes(term) ||
          loc.localidad.toLowerCase().includes(term),
      )
    }

    setFilteredLocations(filtered)
  }, [locations, selectedProvince, searchTerm])

  useEffect(() => {
    filterLocations()
  }, [filterLocations])

  const handleMarkerClick = (location: Location) => {
    setSelectedLocation(location)
  }

  const handleInfoWindowClose = () => {
    setSelectedLocation(null)
  }

  // Loading states
  if (apiKeyLoading) {
    return (
      <div className={`flex items-center justify-center h-96 bg-gray-100 rounded-lg ${className}`}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-redfutura-blue mx-auto mb-2"></div>
          <p className="text-gray-600">Cargando configuración del mapa...</p>
        </div>
      </div>
    )
  }

  if (apiKeyError) {
    return (
      <div className={`flex items-center justify-center h-96 bg-gray-100 rounded-lg ${className}`}>
        <div className="text-center">
          <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-2" />
          <p className="text-gray-600">Error cargando el mapa</p>
          <p className="text-sm text-gray-500">{apiKeyError}</p>
        </div>
      </div>
    )
  }

  if (loadError) {
    return (
      <div className={`flex items-center justify-center h-96 bg-gray-100 rounded-lg ${className}`}>
        <div className="text-center">
          <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-2" />
          <p className="text-gray-600">Error cargando Google Maps</p>
        </div>
      </div>
    )
  }

  if (!isLoaded) {
    return (
      <div className={`flex items-center justify-center h-96 bg-gray-100 rounded-lg ${className}`}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-redfutura-blue mx-auto mb-2"></div>
          <p className="text-gray-600">Cargando mapa...</p>
        </div>
      </div>
    )
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Controles de filtro */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Búsqueda */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <input
            type="text"
            placeholder="Buscar por nombre, dirección o localidad..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-redfutura-blue focus:border-transparent"
          />
        </div>

        {/* Filtro por provincia */}
        <div className="sm:w-48">
          <select
            value={selectedProvince}
            onChange={(e) => setSelectedProvince(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-redfutura-blue focus:border-transparent"
          >
            <option value="all">Todas las provincias</option>
            {provinces.map((province) => (
              <option key={province} value={province}>
                {province}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Contador de resultados */}
      <div className="text-sm text-gray-600">
        {isLoading ? (
          "Cargando ubicaciones..."
        ) : (
          <>
            Mostrando {filteredLocations.length} de {locations.length} ubicaciones
            {searchTerm && ` para "${searchTerm}"`}
            {selectedProvince !== "all" && ` en ${selectedProvince}`}
          </>
        )}
      </div>

      {/* Mapa */}
      <div className="rounded-lg overflow-hidden shadow-lg">
        <GoogleMap mapContainerStyle={mapContainerStyle} center={center} zoom={6} options={mapOptions}>
          {filteredLocations.map((location) => (
            <Marker
              key={location.id}
              position={{ lat: location.lat, lng: location.lng }}
              onClick={() => handleMarkerClick(location)}
              icon={{
                url: "/map-marker.svg",
                scaledSize: new window.google.maps.Size(32, 32),
                anchor: new window.google.maps.Point(16, 32),
              }}
            />
          ))}

          {selectedLocation && (
            <InfoWindow
              position={{ lat: selectedLocation.lat, lng: selectedLocation.lng }}
              onCloseClick={handleInfoWindowClose}
            >
              <div className="p-2 max-w-xs">
                <h3 className="font-semibold text-lg mb-2 text-redfutura-blue">{selectedLocation.nombre}</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 text-gray-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p>{selectedLocation.direccion}</p>
                      <p className="text-gray-600">
                        {selectedLocation.localidad}, {selectedLocation.provincia}
                      </p>
                    </div>
                  </div>

                  {selectedLocation.telefono && (
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-gray-500 flex-shrink-0" />
                      <a href={`tel:${selectedLocation.telefono}`} className="text-redfutura-blue hover:underline">
                        {selectedLocation.telefono}
                      </a>
                    </div>
                  )}

                  {selectedLocation.email && (
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-gray-500 flex-shrink-0" />
                      <a href={`mailto:${selectedLocation.email}`} className="text-redfutura-blue hover:underline">
                        {selectedLocation.email}
                      </a>
                    </div>
                  )}

                  {selectedLocation.website && (
                    <div className="flex items-center gap-2">
                      <ExternalLink className="h-4 w-4 text-gray-500 flex-shrink-0" />
                      <a
                        href={selectedLocation.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-redfutura-blue hover:underline"
                      >
                        Visitar sitio web
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </InfoWindow>
          )}
        </GoogleMap>
      </div>
    </div>
  )
}
