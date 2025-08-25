"use client"

import { useState, useEffect, useMemo } from "react"
import { Search, MapPin, List, Map, Phone, Mail, ExternalLink } from "lucide-react"
import LocationMap from "@/components/integrantes/location-map"
import { getLocations, type Location } from "@/services/location-service"

// Provincias argentinas
const PROVINCIAS = [
  "Todas",
  "Buenos Aires",
  "Catamarca",
  "Chaco",
  "Chubut",
  "Córdoba",
  "Corrientes",
  "Entre Ríos",
  "Formosa",
  "Jujuy",
  "La Pampa",
  "La Rioja",
  "Mendoza",
  "Misiones",
  "Neuquén",
  "Río Negro",
  "Salta",
  "San Juan",
  "San Luis",
  "Santa Cruz",
  "Santa Fe",
  "Santiago del Estero",
  "Tierra del Fuego",
  "Tucumán",
]

export default function IntegrantesClientPage() {
  const [locations, setLocations] = useState<Location[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedProvincia, setSelectedProvincia] = useState("Todas")
  const [viewMode, setViewMode] = useState<"map" | "list">("map")

  useEffect(() => {
    const loadLocations = async () => {
      try {
        setLoading(true)
        const data = await getLocations()
        setLocations(data)
      } catch (err) {
        console.error("Error loading locations:", err)
        setError("Error al cargar las ubicaciones")
      } finally {
        setLoading(false)
      }
    }

    loadLocations()
  }, [])

  const filteredLocations = useMemo(() => {
    return locations.filter((location) => {
      const matchesSearch =
        location.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        location.direccion.toLowerCase().includes(searchTerm.toLowerCase()) ||
        location.localidad.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesProvincia = selectedProvincia === "Todas" || location.provincia === selectedProvincia

      return matchesSearch && matchesProvincia
    })
  }, [locations, searchTerm, selectedProvincia])

  const handleLocationClick = (location: Location) => {
    // Si estamos en vista de lista, cambiar a mapa y centrar en la ubicación
    if (viewMode === "list") {
      setViewMode("map")
    }
    // El mapa se centrará automáticamente en la ubicación seleccionada
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-redfutura-blue mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando ubicaciones...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-redfutura-blue text-white px-4 py-2 rounded-md hover:bg-redfutura-blue/90"
          >
            Reintentar
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Nuestros Integrantes</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Descubrí todos los comercios que forman parte de Red Futura en Argentina
          </p>
        </div>

        {/* Controles en una sola fila */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            {/* Buscador */}
            <div className="relative flex-1 w-full lg:max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Buscar por nombre, dirección o localidad..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-redfutura-blue focus:border-transparent"
              />
            </div>

            {/* Filtro de provincias */}
            <div className="w-full lg:w-auto">
              <select
                value={selectedProvincia}
                onChange={(e) => setSelectedProvincia(e.target.value)}
                className="w-full lg:w-auto px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-redfutura-blue focus:border-transparent bg-white"
              >
                {PROVINCIAS.map((provincia) => (
                  <option key={provincia} value={provincia}>
                    {provincia}
                  </option>
                ))}
              </select>
            </div>

            {/* Botón cambiar vista */}
            <div className="flex bg-gray-100 rounded-md p-1">
              <button
                onClick={() => setViewMode("map")}
                className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
                  viewMode === "map" ? "bg-white text-redfutura-blue shadow-sm" : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <Map className="h-4 w-4" />
                <span className="hidden sm:inline">Mapa</span>
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
                  viewMode === "list" ? "bg-white text-redfutura-blue shadow-sm" : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <List className="h-4 w-4" />
                <span className="hidden sm:inline">Lista</span>
              </button>
            </div>
          </div>

          {/* Contador de resultados */}
          <div className="mt-4 text-sm text-gray-600">
            {filteredLocations.length} comercio{filteredLocations.length !== 1 ? "s" : ""} encontrado
            {filteredLocations.length !== 1 ? "s" : ""}
            {selectedProvincia !== "Todas" && ` en ${selectedProvincia}`}
          </div>
        </div>

        {/* Contenido principal */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          {viewMode === "map" ? (
            <div className="h-[600px]">
              <LocationMap locations={filteredLocations} />
            </div>
          ) : (
            <div className="p-6">
              {filteredLocations.length === 0 ? (
                <div className="text-center py-12">
                  <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No se encontraron comercios</h3>
                  <p className="text-gray-600">
                    Intenta ajustar los filtros o el término de búsqueda para encontrar más resultados.
                  </p>
                </div>
              ) : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {filteredLocations.map((location) => (
                    <div
                      key={location.id}
                      className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                      onClick={() => handleLocationClick(location)}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="font-semibold text-gray-900 text-lg">{location.nombre}</h3>
                        <MapPin className="h-5 w-5 text-redfutura-blue flex-shrink-0 ml-2" />
                      </div>

                      <div className="space-y-2 text-sm text-gray-600 mb-4">
                        <p className="flex items-start gap-2">
                          <MapPin className="h-4 w-4 text-gray-400 flex-shrink-0 mt-0.5" />
                          <span>
                            {location.direccion}
                            <br />
                            {location.localidad}, {location.provincia}
                          </span>
                        </p>

                        {location.telefono && (
                          <p className="flex items-center gap-2">
                            <Phone className="h-4 w-4 text-gray-400" />
                            <span>{location.telefono}</span>
                          </p>
                        )}

                        {location.email && (
                          <p className="flex items-center gap-2">
                            <Mail className="h-4 w-4 text-gray-400" />
                            <span className="truncate">{location.email}</span>
                          </p>
                        )}
                      </div>

                      <div className="flex gap-2 pt-3 border-t border-gray-100">
                        {location.telefono && (
                          <a
                            href={`tel:${location.telefono}`}
                            className="flex items-center gap-1 px-3 py-1.5 bg-green-50 text-green-700 rounded-md text-xs font-medium hover:bg-green-100 transition-colors"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Phone className="h-3 w-3" />
                            Llamar
                          </a>
                        )}

                        {location.email && (
                          <a
                            href={`mailto:${location.email}`}
                            className="flex items-center gap-1 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-md text-xs font-medium hover:bg-blue-100 transition-colors"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Mail className="h-3 w-3" />
                            Email
                          </a>
                        )}

                        <a
                          href={`https://maps.google.com/?q=${encodeURIComponent(
                            `${location.direccion}, ${location.localidad}, ${location.provincia}`,
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 px-3 py-1.5 bg-gray-50 text-gray-700 rounded-md text-xs font-medium hover:bg-gray-100 transition-colors"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <ExternalLink className="h-3 w-3" />
                          Ver en Maps
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
