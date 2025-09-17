import Papa from "papaparse"

// Member interface moved directly into this file
export interface Member {
  id: number
  nombre: string
  direccion: string
  localidad: string
  provincia: string
  telefono?: string
  email?: string
  latitud?: number
  longitud?: number
}

export interface LocationData {
  id: number
  nombre: string
  direccion: string
  localidad: string
  provincia: string
  telefono?: string
  email?: string
  latitud: number
  longitud: number
}

// Location interface for compatibility with the map component
export interface Location {
  id: number
  nombre: string
  direccion: string
  localidad: string
  provincia: string
  telefono?: string
  email?: string
  latitud: number
  longitud: number
  lat: number
  lng: number
}

// URL del CSV de Google Sheets desde variable de entorno
const LOCATIONS_CSV_URL =
  process.env.GOOGLE_SHEETS_CSV_URL ||
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vSJWmOQR2VzZShk_u6svWpTuwvEuza-L3hW-1nmRt1upKkFhN2NsnYokVWDUN2QrPDTR_75fNjI5WMZ/pub?gid=0&single=true&output=csv"

// Caché en memoria para almacenar los datos una vez cargados
let locationsCache: LocationData[] | null = null
let cacheTimestamp: number | null = null
const CACHE_DURATION = 5 * 60 * 1000 // 5 minutos en milisegundos

// Variable centralizada para el conteo de comercios
let comerciosCount: number | null = null

// Datos de ejemplo para usar como respaldo si la carga falla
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
  // Más ubicaciones de respaldo
  {
    id: 4,
    nombre: "Red Futura Rosario",
    direccion: "Av. Pellegrini 123",
    localidad: "Rosario",
    provincia: "Santa Fe",
    telefono: "0341-555-1234",
    email: "rosario@redfutura.com",
    latitud: -32.9468,
    longitud: -60.6393,
  },
  {
    id: 5,
    nombre: "Red Futura Tucumán",
    direccion: "Av. Aconquija 456",
    localidad: "San Miguel de Tucumán",
    provincia: "Tucumán",
    telefono: "0381-222-3333",
    email: "tucuman@redfutura.com",
    latitud: -26.8083,
    longitud: -65.2176,
  },
]

// Coordenadas aproximadas para las provincias argentinas
const provinciasCoordenadas = {
  "Buenos Aires": { lat: -34.6037, lng: -58.3816 },
  Catamarca: { lat: -28.4696, lng: -65.7852 },
  Chaco: { lat: -27.451, lng: -58.9865 },
  Chubut: { lat: -43.3, lng: -65.1 }, // Coordenadas corregidas para Chubut
  Córdoba: { lat: -31.4201, lng: -64.1888 },
  Corrientes: { lat: -27.4806, lng: -58.8341 },
  "Entre Ríos": { lat: -31.7413, lng: -60.5115 },
  Formosa: { lat: -26.1775, lng: -58.1781 },
  Jujuy: { lat: -24.1858, lng: -65.2995 },
  "La Pampa": { lat: -36.6167, lng: -64.2833 },
  "La Rioja": { lat: -29.4131, lng: -66.8558 },
  Mendoza: { lat: -32.8908, lng: -68.8272 },
  Misiones: { lat: -27.3621, lng: -55.9007 },
  Neuquén: { lat: -38.9516, lng: -68.0591 },
  "Río Negro": { lat: -40.8135, lng: -62.9967 },
  Salta: { lat: -24.7859, lng: -65.4117 },
  "San Juan": { lat: -31.5375, lng: -68.5364 },
  "San Luis": { lat: -33.3022, lng: -66.3376 },
  "Santa Cruz": { lat: -51.623, lng: -69.2168 },
  "Santa Fe": { lat: -31.6106, lng: -60.6973 },
  "Santiago del Estero": { lat: -27.7951, lng: -64.2615 },
  "Tierra del Fuego": { lat: -54.8064, lng: -68.3051 },
  Tucumán: { lat: -26.8083, lng: -65.2176 },
}

/**
 * Obtiene el conteo actual de comercios integrantes
 * @returns Número de comercios integrantes
 */
export async function getComerciosCount(): Promise<number> {
  // Si ya tenemos el conteo en caché, lo devolvemos
  if (comerciosCount !== null) {
    return comerciosCount
  }

  try {
    // Obtener los datos de ubicaciones
    const locations = await getLocationsFromCSV()
    comerciosCount = locations.length
    return comerciosCount
  } catch (error) {
    console.error("Error al obtener conteo de comercios:", error)
    // En caso de error, usar el conteo de fallback
    comerciosCount = fallbackLocations.length
    return comerciosCount
  }
}

// Modificar la función getComerciosCountSync para redondear a la decena inferior
/**
 * Obtiene el conteo de comercios de forma síncrona (para uso en componentes)
 * Devuelve un valor redondeado a la decena inferior
 * @returns Número de comercios redondeado (150 por defecto)
 */
export function getComerciosCountSync(): number {
  // Si no hay conteo, usar 150 como valor por defecto
  if (comerciosCount === null) {
    return 150
  }

  // Redondear a la decena inferior (ej: 158 -> 150, 142 -> 140)
  return Math.floor(comerciosCount / 10) * 10
}

/**
 * Genera texto dinámico con el conteo de comercios
 * @param template Template string con {count} como placeholder
 * @returns Texto con el conteo reemplazado
 */
export function getComerciosText(template: string): string {
  const count = getComerciosCountSync()
  return template.replace("{count}", count.toString())
}

/**
 * Función de compatibilidad para el mapa - devuelve Location[]
 * @returns Promise con los datos de ubicación como Location[]
 */
export async function getLocations(): Promise<Location[]> {
  const locationData = await getLocationsFromCSV()
  return locationData.map((location) => ({
    id: location.id,
    nombre: location.nombre,
    direccion: location.direccion,
    localidad: location.localidad,
    provincia: location.provincia,
    telefono: location.telefono,
    email: location.email,
    latitud: location.latitud,
    longitud: location.longitud,
    lat: location.latitud, // Alias para compatibilidad con Google Maps
    lng: location.longitud, // Alias para compatibilidad con Google Maps
  }))
}

/**
 * Obtiene los datos de ubicación desde el CSV o desde la caché
 * @returns Promise con los datos de ubicación
 */
export async function getLocationsFromCSV(): Promise<LocationData[]> {
  // Verificar si el caché es válido
  const now = Date.now()
  if (locationsCache !== null && cacheTimestamp !== null && now - cacheTimestamp < CACHE_DURATION) {
    console.log("Usando datos de ubicaciones desde caché en memoria")
    return locationsCache
  }

  try {
    console.log("Cargando datos de ubicaciones desde CSV:", LOCATIONS_CSV_URL)

    // Intentar cargar los datos desde la URL
    let response
    try {
      response = await fetch(LOCATIONS_CSV_URL, {
        cache: "no-store",
        headers: {
          "Content-Type": "text/csv",
          "Cache-Control": "no-cache",
        },
      })
    } catch (error) {
      console.error("Error al hacer fetch del CSV:", error)
      throw new Error("Error al conectar con el servidor CSV")
    }

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`)
    }

    let csvText
    try {
      csvText = await response.text()
    } catch (error) {
      console.error("Error al obtener el texto del CSV:", error)
      throw new Error("Error al procesar la respuesta del CSV")
    }

    if (!csvText || csvText.trim().length === 0) {
      throw new Error("CSV vacío")
    }

    console.log("CSV cargado correctamente, longitud:", csvText.length)

    // Procesar el CSV con PapaParse
    const locations = await parseCSV(csvText)

    if (locations.length > 0) {
      console.log(`Procesadas ${locations.length} ubicaciones válidas`)

      // Guardar en caché para futuros usos
      locationsCache = locations
      cacheTimestamp = now
      // Actualizar el conteo de comercios
      comerciosCount = locations.length

      return locations
    } else {
      throw new Error("No se encontraron ubicaciones válidas en el CSV")
    }
  } catch (error) {
    console.error("Error al cargar datos desde CSV:", error)

    // Si hay un error, usar los datos de respaldo
    console.log("Usando datos de respaldo para ubicaciones")

    // Guardar los datos de respaldo en caché también
    locationsCache = fallbackLocations
    cacheTimestamp = now
    comerciosCount = fallbackLocations.length

    return fallbackLocations
  }
}

/**
 * Verifica si las coordenadas están dentro de Argentina
 * @param lat Latitud
 * @param lng Longitud
 * @returns true si las coordenadas están dentro de Argentina
 */
function coordenadasEnArgentina(lat: number, lng: number): boolean {
  // Límites aproximados de Argentina
  return lat >= -55 && lat <= -22 && lng >= -73 && lng <= -53
}

/**
 * Corrige las coordenadas basándose en la provincia
 * @param lat Latitud original
 * @param lng Longitud original
 * @param provincia Nombre de la provincia
 * @returns Coordenadas corregidas
 */
function corregirCoordenadas(lat: number, lng: number, provincia: string): { lat: number; lng: number } {
  // Si las coordenadas parecen estar invertidas, intercambiarlas
  if (!coordenadasEnArgentina(lat, lng) && coordenadasEnArgentina(lng, lat)) {
    console.log(`Coordenadas invertidas detectadas: (${lat}, ${lng}), intercambiando...`)
    return { lat: lng, lng: lat }
  }

  // Si las coordenadas están fuera de Argentina y tenemos coordenadas para la provincia
  if (!coordenadasEnArgentina(lat, lng)) {
    const provinciaLower = provincia.toLowerCase().trim()

    // Buscar la provincia en nuestro diccionario (ignorando acentos y mayúsculas)
    const provinciaEncontrada = Object.keys(provinciasCoordenadas).find(
      (p) =>
        p
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "") === provinciaLower.normalize("NFD").replace(/[\u0300-\u036f]/g, ""),
    )

    if (provinciaEncontrada) {
      console.log(
        `Usando coordenadas de referencia para ${provincia}: ${JSON.stringify(provinciasCoordenadas[provinciaEncontrada])}`,
      )
      return provinciasCoordenadas[provinciaEncontrada]
    }
  }

  // Si no podemos corregir, devolver las coordenadas originales
  return { lat, lng }
}

/**
 * Procesa el CSV y extrae los datos de ubicación
 * @param csvText Texto del CSV
 * @returns Promise con los datos procesados
 */
async function parseCSV(csvText: string): Promise<LocationData[]> {
  return new Promise((resolve, reject) => {
    Papa.parse(csvText, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        try {
          if (!results.data || results.data.length === 0) {
            reject(new Error("No se encontraron datos en el CSV"))
            return
          }

          // Detectar los nombres de las columnas
          const firstRow = results.data[0]
          const columnNames = Object.keys(firstRow)

          console.log("Nombres de columnas detectados:", columnNames)

          // Buscar las columnas necesarias
          const nombreCol = findColumn(columnNames, ["Nombre Fantasia", "nombre", "Nombre"])
          const direccionCol = findColumn(columnNames, ["Direccion Comercial", "direccion", "Direccion", "Dirección"])
          const localidadCol = findColumn(columnNames, ["Localidad", "localidad", "Ciudad"])
          const provinciaCol = findColumn(columnNames, ["Provincia", "provincia", "Estado"])
          const telefonoCol = findColumn(columnNames, ["Telefono", "telefono", "Teléfono", "Tel"])
          const emailCol = findColumn(columnNames, ["Email", "email", "Correo", "E-mail"])
          const latitudCol = findColumn(columnNames, ["Latitud", "latitud", "Lat"])
          const longitudCol = findColumn(columnNames, ["Longitud", "longitud", "Lng", "Long"])

          // Verificar que se encontraron las columnas necesarias
          if (!nombreCol || !latitudCol || !longitudCol) {
            reject(new Error("No se encontraron todas las columnas necesarias"))
            return
          }

          // Transformar y filtrar los datos
          const locations: LocationData[] = []

          for (let i = 0; i < results.data.length; i++) {
            const row = results.data[i]

            // Verificar que la fila tenga datos
            if (!row || typeof row !== "object") {
              continue
            }

            // Obtener los valores de las columnas
            const nombre = row[nombreCol]
            const direccion = direccionCol ? row[direccionCol] : ""
            const localidad = localidadCol ? row[localidadCol] : ""
            const provincia = provinciaCol ? row[provinciaCol] : ""
            const telefono = telefonoCol ? row[telefonoCol] : undefined
            const email = emailCol ? row[emailCol] : undefined

            // Convertir latitud y longitud a números
            let lat = Number.NaN
            let lng = Number.NaN

            if (latitudCol && row[latitudCol] !== undefined && row[latitudCol] !== null) {
              // Asegurarse de que las comas se conviertan a puntos y se eliminen espacios
              const latStr = String(row[latitudCol]).trim().replace(",", ".")
              lat = Number.parseFloat(latStr)
            }

            if (longitudCol && row[longitudCol] !== undefined && row[longitudCol] !== null) {
              // Asegurarse de que las comas se conviertan a puntos y se eliminen espacios
              const lngStr = String(row[longitudCol]).trim().replace(",", ".")
              lng = Number.parseFloat(lngStr)
            }

            // Verificar que los datos sean válidos
            if (nombre && !isNaN(lat) && !isNaN(lng)) {
              // Depuración especial para Chubut
              if (provincia && provincia.toLowerCase().includes("chubut")) {
                console.log(`UBICACIÓN DE CHUBUT ENCONTRADA: ${nombre}, coordenadas originales: (${lat}, ${lng})`)
              }

              // Corregir coordenadas si es necesario
              const coordenadasCorregidas = corregirCoordenadas(lat, lng, provincia)

              // Si es Chubut y las coordenadas cambiaron, registrar el cambio
              if (
                provincia &&
                provincia.toLowerCase().includes("chubut") &&
                (coordenadasCorregidas.lat !== lat || coordenadasCorregidas.lng !== lng)
              ) {
                console.log(
                  `COORDENADAS DE CHUBUT CORREGIDAS: (${lat}, ${lng}) -> (${coordenadasCorregidas.lat}, ${coordenadasCorregidas.lng})`,
                )
              }

              locations.push({
                id: i + 1,
                nombre: String(nombre),
                direccion: String(direccion || ""),
                localidad: String(localidad || ""),
                provincia: String(provincia || ""),
                telefono: telefono ? String(telefono) : undefined,
                email: email ? String(email) : undefined,
                latitud: coordenadasCorregidas.lat,
                longitud: coordenadasCorregidas.lng,
              })
            } else {
              console.warn(`Ubicación descartada por datos inválidos: ${nombre}, lat=${lat}, lng=${lng}`)
            }
          }

          resolve(locations)
        } catch (error) {
          console.error("Error al procesar CSV:", error)
          reject(error)
        }
      },
      error: (error) => {
        reject(new Error(`Error al procesar el CSV: ${error}`))
      },
    })
  })
}

/**
 * Busca una columna en un array de nombres de columnas
 * @param columns Array de nombres de columnas
 * @param possibleNames Posibles nombres de la columna
 * @returns Nombre de la columna encontrada o undefined
 */
function findColumn(columns: string[], possibleNames: string[]): string | undefined {
  for (const name of possibleNames) {
    const found = columns.find(
      (col) => col.toLowerCase() === name.toLowerCase() || col.toLowerCase().includes(name.toLowerCase()),
    )
    if (found) return found
  }
  return undefined
}

/**
 * Obtiene las provincias únicas de los datos de ubicación
 * @param locations Datos de ubicación
 * @returns Array de provincias únicas ordenadas alfabéticamente
 */
export function getUniqueProvinces(locations: LocationData[]): string[] {
  const provinces = new Set<string>()

  locations.forEach((location) => {
    if (location.provincia) {
      provinces.add(location.provincia)
    }
  })

  return Array.from(provinces).sort()
}

/**
 * Filtra las ubicaciones por provincia y/o término de búsqueda
 * @param locations Todas las ubicaciones
 * @param province Provincia seleccionada (opcional)
 * @param searchTerm Término de búsqueda (opcional)
 * @returns Ubicaciones filtradas
 */
export function filterLocations(locations: LocationData[], province?: string, searchTerm?: string): LocationData[] {
  return locations.filter((location) => {
    // Filtrar por provincia si se especifica
    const matchesProvince = !province || location.provincia === province

    // Filtrar por término de búsqueda si se especifica
    const matchesSearch =
      !searchTerm ||
      location.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      location.direccion.toLowerCase().includes(searchTerm.toLowerCase()) ||
      location.localidad.toLowerCase().includes(searchTerm.toLowerCase()) ||
      location.provincia.toLowerCase().includes(searchTerm.toLowerCase())

    return matchesProvince && matchesSearch
  })
}
