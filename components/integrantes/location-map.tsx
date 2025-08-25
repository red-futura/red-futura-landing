"use client"

import { useState, useCallback, useRef, useEffect } from "react"
import { GoogleMap, Marker, InfoWindow, useJsApiLoader } from "@react-google-maps/api"
import { MapPin, Phone, Mail, ExternalLink } from "lucide-react"
import type { Location } from "@/services/location-service"
import * as google from "google.maps"

interface LocationMapProps {
  locations: Location[]
}

const mapContainerStyle = {
  width: "100%",
  height: "100%",
}

// Centro de Argentina
const defaultCenter = {
  lat: -38.416097,
  lng: -63.616672,
}

const mapOptions = {
  disableDefaultUI: false,
  zoomControl: true,
  streetViewControl: false,
  mapTypeControl: false,
  fullscreenControl: true,
  styles: [
    {
      featureType: "poi",
      elementType: "labels",
      stylers: [{ visibility: "off" }],
    },
  ],
}

export default function LocationMap({ locations }: LocationMapProps) {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null)
  const [mapCenter, setMapCenter] = useState(defaultCenter)
  const [mapZoom, setMapZoom] = useState(4)
  const mapRef = useRef<google.maps.Map | null>(null)

  const { isLoaded, loadError } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
  })

  const onLoad = useCallback((map: google.maps.Map) => {
    mapRef.current = map
  }, [])

  const onUnmount = useCallback(() => {
    mapRef.current = null
  }, [])

  // Ajustar el mapa cuando cambien las ubicaciones
  useEffect(() => {
    if (isLoaded && mapRef.current && locations.length > 0) {
      const bounds = new google.maps.LatLngBounds()

      locations.forEach((location) => {
        if (location.lat && location.lng) {
          bounds.extend({ lat: location.lat, lng: location.lng })
        }
      })

      // Si solo hay una ubicación, centrar en ella con zoom apropiado
      if (locations.length === 1 && locations[0].lat && locations[0].lng) {
        mapRef.current.setCenter({ lat: locations[0].lat, lng: locations[0].lng })
        mapRef.current.setZoom(12)
      } else if (locations.length > 1) {
        // Si hay múltiples ubicaciones, ajustar para mostrar todas
        mapRef.current.fitBounds(bounds)
      } else {
        // Si no hay ubicaciones, mostrar Argentina
        mapRef.current.setCenter(defaultCenter)
        mapRef.current.setZoom(4)
      }
    }
  }, [locations, isLoaded])

  const handleMarkerClick = (location: Location) => {
    setSelectedLocation(location)
    if (mapRef.current && location.lat && location.lng) {
      mapRef.current.panTo({ lat: location.lat, lng: location.lng })
    }
  }

  if (loadError) {
    return (
      <div className="h-full flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">Error al cargar el mapa</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-2 px-4 py-2 bg-redfutura-blue text-white rounded-md hover:bg-redfutura-blue/90"
          >
            Reintentar
          </button>
        </div>
      </div>
    )
  }

  if (!isLoaded) {
    return (
      <div className="h-full flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-redfutura-blue mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando mapa...</p>
        </div>
      </div>
    )
  }

  return (
    <GoogleMap
      mapContainerStyle={mapContainerStyle}
      center={mapCenter}
      zoom={mapZoom}
      onLoad={onLoad}
      onUnmount={onUnmount}
      options={mapOptions}
    >
      {locations.map((location) => {
        if (!location.lat || !location.lng) return null

        return (
          <Marker
            key={location.id}
            position={{ lat: location.lat, lng: location.lng }}
            onClick={() => handleMarkerClick(location)}
            icon={{
              url: "/map-marker.svg",
              scaledSize: new google.maps.Size(32, 32),
              anchor: new google.maps.Point(16, 32),
            }}
          />
        )
      })}

      {selectedLocation && selectedLocation.lat && selectedLocation.lng && (
        <InfoWindow
          position={{ lat: selectedLocation.lat, lng: selectedLocation.lng }}
          onCloseClick={() => setSelectedLocation(null)}
        >
          <div className="p-2 max-w-xs">
            <h3 className="font-semibold text-gray-900 mb-2">{selectedLocation.nombre}</h3>

            <div className="space-y-1 text-sm text-gray-600 mb-3">
              <p className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-gray-400 flex-shrink-0 mt-0.5" />
                <span>
                  {selectedLocation.direccion}
                  <br />
                  {selectedLocation.localidad}, {selectedLocation.provincia}
                </span>
              </p>

              {selectedLocation.telefono && (
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-gray-400" />
                  <span>{selectedLocation.telefono}</span>
                </p>
              )}

              {selectedLocation.email && (
                <p className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-gray-400" />
                  <span className="truncate">{selectedLocation.email}</span>
                </p>
              )}
            </div>

            <div className="flex gap-2 flex-wrap">
              {selectedLocation.telefono && (
                <a
                  href={`tel:${selectedLocation.telefono}`}
                  className="flex items-center gap-1 px-2 py-1 bg-green-50 text-green-700 rounded text-xs font-medium hover:bg-green-100 transition-colors"
                >
                  <Phone className="h-3 w-3" />
                  Llamar
                </a>
              )}

              {selectedLocation.email && (
                <a
                  href={`mailto:${selectedLocation.email}`}
                  className="flex items-center gap-1 px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs font-medium hover:bg-blue-100 transition-colors"
                >
                  <Mail className="h-3 w-3" />
                  Email
                </a>
              )}

              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(
                  `${selectedLocation.direccion}, ${selectedLocation.localidad}, ${selectedLocation.provincia}`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 px-2 py-1 bg-gray-50 text-gray-700 rounded text-xs font-medium hover:bg-gray-100 transition-colors"
              >
                <ExternalLink className="h-3 w-3" />
                Ver en Maps
              </a>
            </div>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  )
}
