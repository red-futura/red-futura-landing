"use client"

import type React from "react"

import { useState, useEffect, useCallback, useRef } from "react"
import { GoogleMap, useJsApiLoader, Marker, InfoWindow } from "@react-google-maps/api"
import { Search, MapPin, List, MapIcon } from "lucide-react"
import {
  getLocationsFromCSV,
  getUniqueProvinces,
  filterLocations,
  type LocationData,
} from "@/services/location-service"

// API key de Google Maps
const GOOGLE_MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY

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
  // Cargar la API de Google Maps usando el hook useJsApiLoader
  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: GOOGLE_MAPS_API_KEY,
    libraries: googleMapsLibraries,
  })

  const [locations, setLocations] = useState<LocationData[]>([])
  const [provinces, setProvinces] = useState<string[]>([])
  const [selectedLocation, setSelectedLocation] = useState<LocationData | null>(null)
  const [selectedProvince, setSelectedProvince] = useState<string | undefined>(undefined)
  const [searchTerm, setSearchTerm] = useState("")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const mapRef = useRef<google.maps.Map | null>(null)
  const [viewType, setViewType] = useState<ViewType>("map")
  const [mapReady, setMapReady] = useState(false)
  const [googleLoaded, setGoogleLoaded] = useState(false)
  const [mapInitialized, setMapInitialized] = useState(false)
  const [userMovedMap, setUserMovedMap] = useState(false)

  // Verificar si Google Maps está disponible
  useEffect(() => {
    if (isLoaded && window.google) {
      console.log("Google Maps API cargada correctamente")
      setGoogleLoaded(true)
    }
  }, [isLoaded])

  // Cargar los datos al montar el componente
  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true)
        console.log("Iniciando carga de datos de ubicaciones...")

        const data = await getLocationsFromCSV()

        if (data && data.length > 0) {
          console.log(`Datos cargados exitosamente: ${data.length} ubicaciones`)
          setLocations(data)
          setProvinces(getUniqueProvinces(data))
        } else {
          console.error("No se encontraron datos válidos, usando datos de respaldo")
          setLocations(fallbackLocations)
          setProvinces(getUniqueProvinces(fallbackLocations))
          setError("Usando datos de respaldo para mostrar el mapa.")
        }

        setLoading(false)
      } catch (err) {
        console.error("Error general al cargar los datos:", err)
        console.log("Usando datos de respaldo debido al error")
        setLocations(fallbackLocations)
        setProvinces(getUniqueProvinces(fallbackLocations))
        setError("Usando datos de respaldo para mostrar el mapa.")
        setLoading(false)
      }
    }

    loadData()
  }, [])

  // Filtrar ubicaciones según provincia y término de búsqueda
  const filteredLocations =
    locations.length > 0 ? filterLocations(locations, selectedProvince, searchTerm) : fallbackLocations

  // Manejar la carga del mapa
  const handleMapLoad = useCallback((map: google.maps.Map) => {
    console.log("Mapa cargado")
    mapRef.current = map
    setMapReady(true)
    setMapInitialized(true)

    map.setCenter(center)
    map.setZoom(4)

    if (window.google) {
      window.google.maps.event.addListener(map, "dragend", () => {
        setUserMovedMap(true)
      })

      window.google.maps.event.addListener(map, "zoom_changed", () => {
        setUserMovedMap(true)
      })
    }
  }, [])

  // Manejar cambio en el término de búsqueda
  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value

    if (window.searchTimeout) {
      clearTimeout(window.searchTimeout)
    }

    window.searchTimeout = setTimeout(() => {
      setSearchTerm(value)
      if (value) {
        setUserMovedMap(false)
      }
    }, 300)
  }, [])

  // Manejar cambio en la provincia seleccionada
  const handleProvinceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value
    const newProvince = value === "todas" ? undefined : value

    setSelectedProvince(newProvince)

    if (mapRef.current) {
      if (value === "todas") {
        mapRef.current.setCenter(center)
        mapRef.current.setZoom(4)
      } else if (newProvince) {
        const provinceLocations = locations.filter((loc) => loc.provincia === newProvince)

        if (provinceLocations.length > 0) {
          const bounds = new window.google.maps.LatLngBounds()
          provinceLocations.forEach((location) => {
            if (!isNaN(location.latitud) && !isNaN(location.longitud)) {
              bounds.extend({ lat: location.latitud, lng: location.longitud })
            }
          })

          const center = bounds.getCenter()
          mapRef.current.panTo(center)

          setTimeout(() => {
            if (mapRef.current) {
              mapRef.current.fitBounds(bounds, { top: 30, right: 30, bottom: 30, left: 30 })
            }
          }, 300)
        }
      }
    }

    setUserMovedMap(false)
  }

  // Manejar clic en un elemento de la lista
  const handleListItemClick = (location: LocationData) => {
    setSelectedLocation(location)

    if (viewType === "list" && window.innerWidth < 768) {
      setViewType("map")

      setTimeout(() => {
        if (mapRef.current) {
          mapRef.current.panTo({ lat: location.latitud, lng: location.longitud })
          mapRef.current.setZoom(15)
          setUserMovedMap(true)
        }
      }, 500)
    } else if (viewType === "map" && mapRef.current) {
      mapRef.current.panTo({ lat: location.latitud, lng: location.longitud })
      mapRef.current.setZoom(15)
      setUserMovedMap(true)
    }
  }

  // Renderizar la vista de lista
  const renderListView = () => {
    return (
      <div className="bg-white rounded-lg overflow-hidden" style={{ height: "500px", overflowY: "auto" }}>
        {filteredLocations.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-gray-500">No se encontraron resultados</p>
          </div>
        ) : (
          <ul className="divide-y divide-gray-200">
            {filteredLocations.map((location) => (
              <li
                key={location.id}
                className={`p-4 hover:bg-gray-50 cursor-pointer transition-colors ${
                  selectedLocation?.id === location.id ? "bg-gray-100" : ""
                }`}
                onClick={() => handleListItemClick(location)}
              >
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <MapPin className="h-5 w-5 text-redfutura-red" />
                  </div>
                  <div className="ml-3">
                    <h3 className="font-medium text-redfutura-blue">{location.nombre}</h3>
                    <p className="text-sm text-gray-600 mt-1">{location.direccion}</p>
                    <p className="text-sm text-gray-600">
                      {location.localidad}, {location.provincia}
                    </p>
                    {location.telefono && <p className="text-xs text-gray-500 mt-1">Tel: {location.telefono}</p>}
                    {location.email && (
                      <p className="text-xs text-gray-500">
                        <a href={`mailto:${location.email}`} className="text-redfutura-blue hover:underline">
                          {location.email}
                        </a>
                      </p>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    )
  }

  // Crear un marcador simple para cada ubicación
  const createMarker = (location: LocationData) => {
    if (!isLoaded || !googleLoaded || !mapReady) return null

    if (isNaN(location.latitud) || isNaN(location.longitud)) {
      return null
    }

    try {
      return (
        <Marker
          key={location.id}
          position={{ lat: location.latitud, lng: location.longitud }}
          onClick={() => setSelectedLocation(location)}
          title={location.nombre}
        />
      )
    } catch (error) {
      console.error("Error al crear marcador:", error)
      return null
    }
  }

  // Renderizar la vista de mapa
  const renderMapView = () => {
    if (loadError) {
      return (
        <div className="flex items-center justify-center h-[500px] bg-gray-100">
          <div className="text-center p-4">
            <p className="text-red-600 font-medium mb-2">Error al cargar Google Maps</p>
            <p className="text-gray-600">Por favor, intenta recargar la página</p>
          </div>
        </div>
      )
    }

    if (!isLoaded) {
      return (
        <div className="flex items-center justify-center h-[500px] bg-gray-100">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-redfutura-blue"></div>
        </div>
      )
    }

    return (
      <div className="relative">
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-80 z-10">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-redfutura-blue"></div>
          </div>
        )}

        {error && (
          <div className="absolute top-0 left-0 right-0 bg-yellow-50 border border-yellow-200 rounded-md p-2 m-2 z-10">
            <p className="text-yellow-700 text-sm">{error}</p>
          </div>
        )}

        <GoogleMap
          mapContainerStyle={mapContainerStyle}
          center={center}
          zoom={4}
          onLoad={handleMapLoad}
          options={{
            streetViewControl: false,
            mapTypeControl: false,
            fullscreenControl: true,
          }}
        >
          {mapInitialized && filteredLocations.map((location) => createMarker(location))}

          {selectedLocation && (
            <InfoWindow
              position={{ lat: selectedLocation.latitud, lng: selectedLocation.longitud }}
              onCloseClick={() => setSelectedLocation(null)}
            >
              <div className="p-2 max-w-xs">
                <h3 className="font-medium text-redfutura-blue text-base">{selectedLocation.nombre}</h3>
                <p className="text-sm text-gray-600 mt-1">{selectedLocation.direccion}</p>
                <p className="text-sm text-gray-600">
                  {selectedLocation.localidad}, {selectedLocation.provincia}
                </p>
                {selectedLocation.telefono && (
                  <p className="text-xs text-gray-500 mt-2">Tel: {selectedLocation.telefono}</p>
                )}
                {selectedLocation.email && (
                  <p className="text-xs text-gray-500">
                    <a href={`mailto:${selectedLocation.email}`} className="text-redfutura-blue hover:underline">
                      {selectedLocation.email}
                    </a>
                  </p>
                )}
              </div>
            </InfoWindow>
          )}
        </GoogleMap>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-4 bg-gray-50 border-b">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Buscar por nombre, dirección o localidad..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-redfutura-blue"
              value={searchTerm}
              onChange={handleSearchChange}
            />
          </div>

          <div className="relative lg:w-64">
            <select
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-redfutura-blue"
              value={selectedProvince || "todas"}
              onChange={handleProvinceChange}
            >
              <option value="todas">Todas las provincias</option>
              {provinces.map((province) => (
                <option key={province} value={province}>
                  {province}
                </option>
              ))}
            </select>
          </div>

          <div className="flex rounded-md shadow-sm flex-shrink-0">
            <button
              type="button"
              className={`px-4 py-2 text-sm font-medium rounded-l-md ${
                viewType === "map" ? "bg-redfutura-blue text-white" : "bg-white text-gray-700 hover:bg-gray-100"
              } border border-gray-300 focus:outline-none focus:ring-1 focus:ring-redfutura-blue`}
              onClick={() => setViewType("map")}
            >
              <div className="flex items-center">
                <MapIcon className="h-4 w-4 mr-1" />
                <span>Mapa</span>
              </div>
            </button>
            <button
              type="button"
              className={`px-4 py-2 text-sm font-medium rounded-r-md ${
                viewType === "list" ? "bg-redfutura-blue text-white" : "bg-white text-gray-700 hover:bg-gray-100"
              } border border-gray-300 border-l-0 focus:outline-none focus:ring-1 focus:ring-redfutura-blue`}
              onClick={() => setViewType("list")}
            >
              <div className="flex items-center">
                <List className="h-4 w-4 mr-1" />
                <span>Lista</span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {viewType === "map" ? renderMapView() : renderListView()}
    </div>
  )
}
