"use client"

import { useState, useEffect, useCallback } from "react"
import { useJsApiLoader, GoogleMap, Marker, InfoWindow } from "@react-google-maps/api"
import { getLocations, type Location } from "@/services/location-service"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Phone, Mail, Search, Loader2 } from "lucide-react"

const mapContainerStyle = {
  width: "100%",
  height: "500px",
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

// Use the API key directly from environment variables
const GOOGLE_MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ""

export default function LocationMap() {
  const [locations, setLocations] = useState<Location[]>([])
  const [filteredLocations, setFilteredLocations] = useState<Location[]>([])
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedProvince, setSelectedProvince] = useState<string>("all")
  const [isLoadingLocations, setIsLoadingLocations] = useState(false)
  const [error, setError] = useState<string>("")

  // Only initialize the loader if we have an API key
  const { isLoaded, loadError } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: GOOGLE_MAPS_API_KEY,
    version: "weekly",
  })

  // Load locations when the map is ready
  useEffect(() => {
    if (isLoaded && GOOGLE_MAPS_API_KEY) {
      loadLocations()
    }
  }, [isLoaded])

  const loadLocations = async () => {
    setIsLoadingLocations(true)
    setError("")

    try {
      const data = await getLocations()
      setLocations(data)
      setFilteredLocations(data)
    } catch (error) {
      console.error("Error cargando ubicaciones:", error)
      setError("Error cargando ubicaciones")
    } finally {
      setIsLoadingLocations(false)
    }
  }

  // Filter locations
  useEffect(() => {
    let filtered = locations

    if (selectedProvince !== "all") {
      filtered = filtered.filter((location) => location.provincia === selectedProvince)
    }

    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase()
      filtered = filtered.filter(
        (location) =>
          location.nombre.toLowerCase().includes(term) ||
          location.direccion.toLowerCase().includes(term) ||
          location.localidad.toLowerCase().includes(term),
      )
    }

    setFilteredLocations(filtered)
  }, [locations, selectedProvince, searchTerm])

  const handleMarkerClick = useCallback((location: Location) => {
    setSelectedLocation(location)
  }, [])

  const handleInfoWindowClose = useCallback(() => {
    setSelectedLocation(null)
  }, [])

  // Get unique provinces
  const provinces = Array.from(new Set(locations.map((loc) => loc.provincia))).sort()

  // Show error if no API key
  if (!GOOGLE_MAPS_API_KEY) {
    return (
      <div className="w-full h-96 flex items-center justify-center bg-gray-100 rounded-lg">
        <div className="text-center">
          <p className="text-red-600 mb-2">Google Maps API key no configurada</p>
          <p className="text-sm text-gray-600">Configura NEXT_PUBLIC_GOOGLE_MAPS_API_KEY</p>
        </div>
      </div>
    )
  }

  if (loadError) {
    return (
      <div className="w-full h-96 flex items-center justify-center bg-gray-100 rounded-lg">
        <div className="text-center">
          <p className="text-red-600 mb-2">Error cargando Google Maps</p>
          <Button onClick={() => window.location.reload()} variant="outline">
            Reintentar
          </Button>
        </div>
      </div>
    )
  }

  if (!isLoaded) {
    return (
      <div className="w-full h-96 flex items-center justify-center bg-gray-100 rounded-lg">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-2" />
          <p>Cargando Google Maps...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="w-full h-96 flex items-center justify-center bg-gray-100 rounded-lg">
        <div className="text-center">
          <p className="text-red-600 mb-2">{error}</p>
          <Button onClick={loadLocations} variant="outline">
            Reintentar
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Search and filter controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            Buscar comercios integrantes
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder="Buscar por nombre, dirección o localidad..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
              />
            </div>
            <div className="sm:w-48">
              <Select value={selectedProvince} onValueChange={setSelectedProvince}>
                <SelectTrigger>
                  <SelectValue placeholder="Todas las provincias" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas las provincias</SelectItem>
                  {provinces.map((province) => (
                    <SelectItem key={province} value={province}>
                      {province}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <p className="text-sm text-gray-600">
            Mostrando {filteredLocations.length} de {locations.length} comercios
          </p>
        </CardContent>
      </Card>

      {/* Map */}
      <div className="relative">
        {isLoadingLocations && (
          <div className="absolute inset-0 bg-white/80 flex items-center justify-center z-10 rounded-lg">
            <div className="text-center">
              <Loader2 className="h-8 w-8 animate-spin mx-auto mb-2" />
              <p>Cargando ubicaciones...</p>
            </div>
          </div>
        )}

        <GoogleMap mapContainerStyle={mapContainerStyle} center={center} zoom={6} options={mapOptions}>
          {filteredLocations.map((location) => (
            <Marker
              key={location.id}
              position={{ lat: location.lat, lng: location.lng }}
              onClick={() => handleMarkerClick(location)}
              title={location.nombre}
            />
          ))}

          {selectedLocation && (
            <InfoWindow
              position={{ lat: selectedLocation.lat, lng: selectedLocation.lng }}
              onCloseClick={handleInfoWindowClose}
            >
              <div className="p-2 max-w-xs">
                <h3 className="font-semibold text-lg mb-2">{selectedLocation.nombre}</h3>
                <div className="space-y-1 text-sm">
                  <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 mt-0.5 text-gray-500 flex-shrink-0" />
                    <span>
                      {selectedLocation.direccion}
                      {selectedLocation.localidad && `, ${selectedLocation.localidad}`}
                      {selectedLocation.provincia && `, ${selectedLocation.provincia}`}
                    </span>
                  </div>
                  {selectedLocation.telefono && (
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-gray-500" />
                      <a href={`tel:${selectedLocation.telefono}`} className="text-blue-600 hover:underline">
                        {selectedLocation.telefono}
                      </a>
                    </div>
                  )}
                  {selectedLocation.email && (
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-gray-500" />
                      <a href={`mailto:${selectedLocation.email}`} className="text-blue-600 hover:underline">
                        {selectedLocation.email}
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </InfoWindow>
          )}
        </GoogleMap>
      </div>

      {/* Location cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredLocations.map((location) => (
          <Card key={location.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <h3 className="font-semibold text-lg mb-2">{location.nombre}</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>
                    {location.direccion}
                    {location.localidad && `, ${location.localidad}`}
                    {location.provincia && `, ${location.provincia}`}
                  </span>
                </div>
                {location.telefono && (
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    <a href={`tel:${location.telefono}`} className="text-blue-600 hover:underline">
                      {location.telefono}
                    </a>
                  </div>
                )}
                {location.email && (
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    <a href={`mailto:${location.email}`} className="text-blue-600 hover:underline">
                      {location.email}
                    </a>
                  </div>
                )}
              </div>
              <Button
                variant="outline"
                size="sm"
                className="mt-3 w-full bg-transparent"
                onClick={() => handleMarkerClick(location)}
              >
                Ver en mapa
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredLocations.length === 0 && !isLoadingLocations && (
        <div className="text-center py-8">
          <p className="text-gray-500">No se encontraron comercios con los filtros aplicados.</p>
          <Button
            variant="outline"
            onClick={() => {
              setSearchTerm("")
              setSelectedProvince("all")
            }}
            className="mt-2"
          >
            Limpiar filtros
          </Button>
        </div>
      )}
    </div>
  )
}
