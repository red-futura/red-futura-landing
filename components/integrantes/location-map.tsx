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
  const [viewType, setViewType] = useState<ViewType>("map") // Variable de estado para el tipo de vista
  const [mapReady, setMapReady] = useState(false)
  const [googleLoaded, setGoogleLoaded] = useState(false)
  const [markersRendered, setMarkersRendered] = useState(false)
  const [mapInitialized, setMapInitialized] = useState(false)

  // Nuevos estados para controlar el comportamiento del mapa
  const [userMovedMap, setUserMovedMap] = useState(false)
  const lastProvinceRef = useRef<string | undefined>(undefined)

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

        // Limpiar la caché de sessionStorage para forzar una recarga
        sessionStorage.removeItem("locationData")

        // Cargar datos desde CSV
        const data = await getLocationsFromCSV()

        if (data && data.length > 0) {
          console.log(`Datos cargados exitosamente: ${data.length} ubicaciones`)

          // Verificar específicamente las ubicaciones de Chubut
          const chubut = data.filter((loc) => loc.provincia && loc.provincia.toLowerCase().includes("chubut"))
          if (chubut.length > 0) {
            console.log("Ubicaciones de Chubut encontradas:", chubut)
          }

          // Validar las coordenadas antes de guardar en caché
          const validatedData = data.filter((location) => {
            // Verificar si las coordenadas están dentro de Argentina
            const isValidLat = location.latitud >= -55 && location.latitud <= -22
            const isValidLng = location.longitud >= -73 && location.longitud <= -53

            if (!isValidLat || !isValidLng) {
              console.warn(
                `Coordenadas fuera de Argentina para ${location.nombre}: lat=${location.latitud}, lng=${location.longitud}`,
              )
              return false
            }
            return true
          })

          if (validatedData.length < data.length) {
            console.warn(`Se filtraron ${data.length - validatedData.length} ubicaciones con coordenadas inválidas`)
          }

          // Cache the data in sessionStorage
          sessionStorage.setItem("locationData", JSON.stringify(validatedData))

          setLocations(validatedData)
          setProvinces(getUniqueProvinces(validatedData))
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
    locations.length > 0 ? filterLocations(locations, selectedProvince, searchTerm) : fallbackLocations // Usar datos de respaldo si no hay ubicaciones

  useEffect(() => {
    if (filteredLocations.length > 0) {
      console.log(`Preparando para mostrar ${filteredLocations.length} marcadores en el mapa`)

      // Verificar específicamente las ubicaciones de Chubut
      const chubut = filteredLocations.filter((loc) => loc.provincia && loc.provincia.toLowerCase().includes("chubut"))
      if (chubut.length > 0) {
        console.log("Ubicaciones de Chubut filtradas:", chubut)
      }
    }
  }, [filteredLocations])

  // Ajustar el mapa para mostrar todos los marcadores
  const fitBoundsToMarkers = useCallback(() => {
    if (mapRef.current && filteredLocations.length > 0 && isLoaded && mapReady && googleLoaded) {
      try {
        console.log("Ajustando mapa para mostrar", filteredLocations.length, "ubicaciones")
        const bounds = new window.google.maps.LatLngBounds()

        filteredLocations.forEach((location) => {
          if (!isNaN(location.latitud) && !isNaN(location.longitud)) {
            // Verificar que las coordenadas estén en rangos válidos para Argentina
            if (
              location.latitud >= -55 &&
              location.latitud <= -22 &&
              location.longitud >= -73 &&
              location.longitud <= -53
            ) {
              bounds.extend({ lat: location.latitud, lng: location.longitud })

              // Verificar específicamente las ubicaciones de Chubut
              if (location.provincia && location.provincia.toLowerCase().includes("chubut")) {
                console.log(
                  `Añadiendo marcador de Chubut al mapa: ${location.nombre} en (${location.latitud}, ${location.longitud})`,
                )
              }
            } else {
              console.warn(
                `Coordenadas fuera de rango para ${location.nombre}: lat=${location.latitud}, lng=${location.longitud}`,
              )
            }
          }
        })

        // Add padding to the bounds
        mapRef.current.fitBounds(bounds, { top: 30, right: 30, bottom: 30, left: 30 })

        // Limit maximum zoom level based on whether a province is selected
        const maxZoom = selectedProvince ? 10 : 5
        window.google.maps.event.addListenerOnce(mapRef.current, "idle", () => {
          if (mapRef.current && mapRef.current.getZoom() > maxZoom) {
            mapRef.current.setZoom(maxZoom)
          }
        })
      } catch (err) {
        console.error("Error al ajustar el mapa:", err)
      }
    }
  }, [filteredLocations, isLoaded, mapReady, googleLoaded, selectedProvince])

  // Ajustar el mapa cuando cambian las ubicaciones filtradas
  useEffect(() => {
    // Only apply automatic zoom if:
    // 1. We're in map view
    // 2. There are filtered locations
    // 3. The map is loaded
    // 4. The user hasn't manually moved the map OR we're explicitly changing province filter
    if (
      viewType === "map" &&
      filteredLocations.length > 0 &&
      isLoaded &&
      mapRef.current &&
      mapReady &&
      googleLoaded &&
      !userMovedMap
    ) {
      // If going back to "all provinces", reset to default view
      if (!selectedProvince) {
        mapRef.current.setCenter(center)
        mapRef.current.setZoom(4)
      } else {
        // Otherwise fit bounds to the filtered locations
        setTimeout(fitBoundsToMarkers, 100)
      }
    }
  }, [
    filteredLocations,
    fitBoundsToMarkers,
    viewType,
    isLoaded,
    mapReady,
    googleLoaded,
    selectedProvince,
    userMovedMap,
  ])

  // Manejar la carga del mapa
  const handleMapLoad = useCallback((map: google.maps.Map) => {
    console.log("Mapa cargado")
    mapRef.current = map
    setMapReady(true)
    setMapInitialized(true)

    // Set initial view to show all of Argentina with a lower zoom level
    map.setCenter(center)
    map.setZoom(4) // Changed from 5 to 4 for a wider initial view

    // Configurar listener para detectar cuando el usuario mueve el mapa manualmente
    if (window.google) {
      window.google.maps.event.addListener(map, "dragend", () => {
        console.log("Usuario movió el mapa manualmente")
        setUserMovedMap(true)
      })

      // Configurar listener para detectar cuando el usuario hace zoom manualmente
      window.google.maps.event.addListener(map, "zoom_changed", () => {
        console.log("Usuario cambió el zoom manualmente")
        setUserMovedMap(true)
      })
    }
  }, [])

  // Manejar cambio en el término de búsqueda
  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value

    // Clear any existing timeout
    if (window.searchTimeout) {
      clearTimeout(window.searchTimeout)
    }

    // Set a timeout to update the search term after typing stops
    window.searchTimeout = setTimeout(() => {
      setSearchTerm(value)
      // Only reset user movement for non-empty searches
      if (value) {
        setUserMovedMap(false)
      }
    }, 300) // 300ms delay
  }, [])

  // Manejar cambio en la provincia seleccionada
  const handleProvinceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value
    const newProvince = value === "todas" ? undefined : value

    // Verificar específicamente si se seleccionó Chubut
    if (value.toLowerCase().includes("chubut")) {
      console.log("Provincia de Chubut seleccionada, buscando ubicaciones...")
    }

    // Set the new province
    setSelectedProvince(newProvince)

    if (mapRef.current) {
      // If going back to "all provinces", reset the map view
      if (value === "todas") {
        mapRef.current.setCenter(center)
        mapRef.current.setZoom(4) // Lower zoom level to show all of Argentina
      } else if (newProvince) {
        // For a specific province, find its locations and create a smooth transition
        const provinceLocations = locations.filter((loc) => loc.provincia === newProvince)

        if (provinceLocations.length > 0) {
          // Create bounds for the province
          const bounds = new window.google.maps.LatLngBounds()
          provinceLocations.forEach((location) => {
            if (!isNaN(location.latitud) && !isNaN(location.longitud)) {
              // Verificar que las coordenadas estén en rangos válidos para Argentina
              if (
                location.latitud >= -55 &&
                location.latitud <= -22 &&
                location.longitud >= -73 &&
                location.longitud <= -53
              ) {
                bounds.extend({ lat: location.latitud, lng: location.longitud })
              } else {
                console.warn(
                  `Coordenadas fuera de rango para ${location.nombre}: lat=${location.latitud}, lng=${location.longitud}`,
                )
              }
            }
          })

          // Get the center of the province
          const center = bounds.getCenter()

          // First pan to the center of the province (smooth movement)
          mapRef.current.panTo(center)

          // Then fit bounds with a slight delay for a smoother transition
          setTimeout(() => {
            if (mapRef.current) {
              mapRef.current.fitBounds(bounds, { top: 30, right: 30, bottom: 30, left: 30 })

              // Limit maximum zoom level for province view
              window.google.maps.event.addListenerOnce(mapRef.current, "idle", () => {
                if (mapRef.current && mapRef.current.getZoom() > 10) {
                  mapRef.current.setZoom(10)
                }
              })
            }
          }, 300)
        }
      }
    }

    // Reset user movement flag to allow automatic adjustments
    setUserMovedMap(false)
  }

  // Ajustar el mapa cuando cambian las ubicaciones filtradas
  useEffect(() => {
    // Only apply automatic zoom if:
    // 1. We're in map view
    // 2. There are filtered locations
    // 3. The map is loaded
    // 4. The user hasn't manually moved the map
    // 5. We're not in the middle of a province change (handled by handleProvinceChange)
    if (
      viewType === "map" &&
      filteredLocations.length > 0 &&
      isLoaded &&
      mapRef.current &&
      mapReady &&
      googleLoaded &&
      !userMovedMap &&
      !selectedProvince // Only auto-zoom on initial load, not when filtering by province
    ) {
      // For initial load or reset to all provinces
      mapRef.current.setCenter(center)
      mapRef.current.setZoom(4)
    }
  }, [
    filteredLocations,
    fitBoundsToMarkers,
    viewType,
    isLoaded,
    mapReady,
    googleLoaded,
    selectedProvince,
    userMovedMap,
  ])

  // Manejar clic en un elemento de la lista
  const handleListItemClick = (location: LocationData) => {
    setSelectedLocation(location)

    // Si estamos en vista de lista y en móvil, cambiar a vista de mapa para mostrar el marcador
    if (viewType === "list" && window.innerWidth < 768) {
      setViewType("map")

      // Dar tiempo para que el mapa se cargue antes de centrar
      setTimeout(() => {
        if (mapRef.current) {
          mapRef.current.panTo({ lat: location.latitud, lng: location.longitud })
          mapRef.current.setZoom(15)
          // Marcar que el usuario ha interactuado con el mapa
          setUserMovedMap(true)
        }
      }, 500)
    } else if (viewType === "map" && mapRef.current) {
      // Si ya estamos en vista de mapa, solo centrar
      mapRef.current.panTo({ lat: location.latitud, lng: location.longitud })
      mapRef.current.setZoom(15)
      // Marcar que el usuario ha interactuado con el mapa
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
      console.warn(`Ubicación con ID ${location.id} tiene coordenadas inválidas:`, location)
      return null
    }

    // Verificar que las coordenadas estén en rangos válidos para Argentina
    if (location.latitud < -55 || location.latitud > -22 || location.longitud < -73 || location.longitud > -53) {
      console.warn(
        `Coordenadas fuera de rango para ${location.nombre}: lat=${location.latitud}, lng=${location.longitud}`,
      )
      return null
    }

    // Verificar específicamente si es una ubicación de Chubut
    if (location.provincia && location.provincia.toLowerCase().includes("chubut")) {
      console.log(
        `Creando marcador para ubicación de Chubut: ${location.nombre} en (${location.latitud}, ${location.longitud})`,
      )
    }

    try {
      // Usar un marcador simple sin iconos personalizados para mayor compatibilidad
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
        {/* Indicador de carga */}
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-80 z-10">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-redfutura-blue"></div>
          </div>
        )}

        {/* Mensaje de error */}
        {error && (
          <div className="absolute top-0 left-0 right-0 bg-yellow-50 border border-yellow-200 rounded-md p-2 m-2 z-10">
            <p className="text-yellow-700 text-sm">{error}</p>
          </div>
        )}

        {/* Componente de Google Maps */}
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
          {/* Marcadores */}
          {mapInitialized && filteredLocations.map((location) => createMarker(location))}

          {/* Ventana de información */}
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
                    <a href={`mailto:${location.email}`} className="text-redfutura-blue hover:underline">
                      {location.email}
                    </a>
                  </p>
                )}
              </div>
            </InfoWindow>
          )}
        </GoogleMap>

        {/* Botón para recargar marcadores (para depuración) */}
        <div className="absolute bottom-4 right-4 z-10 flex gap-2">
          <button
            onClick={resetMapView}
            className="bg-white px-3 py-1 rounded-md shadow-md text-sm text-redfutura-blue hover:bg-gray-50"
          >
            Vista inicial
          </button>
          <button
            onClick={() => {
              // Limpiar la caché y recargar los datos
              sessionStorage.removeItem("locationData")
              window.location.reload()
            }}
            className="bg-white px-3 py-1 rounded-md shadow-md text-sm text-redfutura-blue hover:bg-gray-50"
          >
            Recargar datos
          </button>
        </div>
      </div>
    )
  }

  const resetMapView = useCallback(() => {
    if (mapRef.current) {
      mapRef.current.setCenter(center)
      mapRef.current.setZoom(4)
      setSelectedProvince(undefined)
      setSearchTerm("")
      setUserMovedMap(false)
    }
  }, [])

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* Controles de búsqueda y filtrado - Todo en una línea en pantallas grandes */}
      <div className="p-4 bg-gray-50 border-b">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          {/* Barra de búsqueda */}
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

          {/* Selector de provincias */}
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

          {/* Toggle para cambiar entre vista de mapa y lista */}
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

      {/* Contenido principal (mapa o lista) */}
      {viewType === "map" ? renderMapView() : renderListView()}
    </div>
  )
}
