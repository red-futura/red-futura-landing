import Papa from "papaparse"
import { convertGoogleDriveUrl } from "@/utils/image-utils"

// Interfaces para los tipos de datos
export interface Provider {
  id: number
  name: string
  logo: string
  brands?: string
  category?: string
  website?: string
  description?: string
}

// URL del CSV de Google Sheets para proveedores
const PROVIDERS_CSV_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vSY56CGf62nuDaO9Qj2HYvuw72iMY4-OBynr-r_I1kxCoYU59Vu8ggYDcKETqcwgbNGfYw-EGu75x4k/pub?output=csv"

/**
 * Servicio para obtener datos de proveedores
 */
export const ProvidersService = {
  /**
   * Obtiene todos los proveedores desde Google Sheets
   * @returns Promise con los proveedores
   */
  getProviders: async (): Promise<Provider[]> => {
    try {
      console.log("Obteniendo proveedores desde:", PROVIDERS_CSV_URL)
      const providers = await fetchProvidersFromCSV(PROVIDERS_CSV_URL)
      console.log(`Obtenidos ${providers.length} proveedores`)
      return providers
    } catch (error) {
      console.error("Error al obtener proveedores:", error)
      // Si hay un error, devolver los datos de ejemplo
      console.warn("Usando datos de ejemplo para proveedores")
      return fallbackProviders
    }
  },

  /**
   * Obtiene proveedores por categoría
   * @param category Categoría de proveedores
   * @returns Promise con los proveedores de la categoría especificada
   */
  getProvidersByCategory: async (category: string): Promise<Provider[]> => {
    try {
      const allProviders = await ProvidersService.getProviders()
      const filteredProviders = allProviders.filter((provider) => provider.category === category || !category)
      return filteredProviders
    } catch (error) {
      console.error("Error al filtrar proveedores por categoría:", error)
      return []
    }
  },

  /**
   * Obtiene un proveedor por su ID
   * @param id ID del proveedor
   * @returns Promise con el proveedor o null si no existe
   */
  getProviderById: async (id: number): Promise<Provider | null> => {
    try {
      const allProviders = await ProvidersService.getProviders()
      const provider = allProviders.find((p) => p.id === id) || null
      return provider
    } catch (error) {
      console.error("Error al obtener proveedor por ID:", error)
      return null
    }
  },
}

/**
 * Obtiene y procesa los datos de proveedores desde un CSV
 * @param url URL del CSV de Google Sheets
 * @returns Promise con los datos procesados
 */
async function fetchProvidersFromCSV(url: string): Promise<Provider[]> {
  try {
    // Obtener el CSV
    const response = await fetch(url, {
      cache: "no-store", // Evitar caché
      headers: {
        "Content-Type": "text/csv",
        "Cache-Control": "no-cache",
      },
    })

    if (!response.ok) {
      console.error("Error en la respuesta:", response.status, response.statusText)
      throw new Error(`Error al obtener el CSV: ${response.status}`)
    }

    let csvText
    try {
      csvText = await response.text()
    } catch (error) {
      console.error("Error al obtener el texto del CSV:", error)
      throw new Error("Error al procesar la respuesta del CSV")
    }

    console.log("CSV obtenido, longitud:", csvText.length)
    console.log("Primeros 100 caracteres:", csvText.substring(0, 100))

    // Verificar si el CSV está vacío o no es válido
    if (!csvText || csvText.trim().length === 0) {
      console.error("El CSV está vacío")
      throw new Error("El CSV está vacío")
    }

    // Procesar el CSV con PapaParse
    return new Promise((resolve, reject) => {
      try {
        Papa.parse(csvText, {
          header: true,
          skipEmptyLines: true,
          complete: (results) => {
            try {
              // Resto del código igual...
              console.log("Resultados del parsing:", results)

              if (!results.data || results.data.length === 0) {
                console.error("No se encontraron datos en el CSV")
                reject(new Error("No se encontraron datos en el CSV"))
                return
              }

              console.log("Ejemplo de fila:", results.data[0])
              console.log("Nombres de columnas:", results.meta.fields)

              // Detectar los nombres de las columnas
              const firstRow = results.data[0]
              const columnNames = Object.keys(firstRow)

              console.log("Nombres de columnas detectados:", columnNames)

              // Buscar las columnas necesarias
              const nombreCol = findColumn(columnNames, ["Nombre", "nombre", "Name", "name"])
              const marcasCol = findColumn(columnNames, ["Marcas", "marcas", "Brands", "brands"])
              const logoCol = findColumn(columnNames, ["Logo", "logo", "Image", "image"])

              console.log("Columnas encontradas:", {
                nombreCol,
                marcasCol,
                logoCol,
              })

              // Verificar que se encontraron las columnas necesarias
              if (!nombreCol || !logoCol) {
                console.error("No se encontraron todas las columnas necesarias")
                reject(new Error("No se encontraron todas las columnas necesarias en el CSV"))
                return
              }

              // Transformar y filtrar los datos
              const providers: Provider[] = []

              for (let i = 0; i < results.data.length; i++) {
                const row = results.data[i]

                // Verificar que la fila tenga datos
                if (!row || typeof row !== "object") {
                  console.log(`Fila ${i} inválida:`, row)
                  continue
                }

                // Obtener los valores de las columnas
                const name = row[nombreCol]
                const brands = marcasCol ? row[marcasCol] : undefined
                const logo = row[logoCol]

                // Verificar que los datos sean válidos
                if (name && logo) {
                  // Procesar la URL del logo
                  const logoUrl = logo.trim()

                  // Convertir URL de Google Drive si es necesario
                  const processedLogo = logoUrl.includes("drive.google.com") ? convertGoogleDriveUrl(logoUrl) : logoUrl

                  console.log(`Logo para ${name}:`, {
                    original: logoUrl,
                    processed: processedLogo,
                  })

                  providers.push({
                    id: i + 1,
                    name: String(name),
                    brands: brands ? String(brands) : undefined,
                    logo: processedLogo,
                  })
                } else {
                  console.log(`Fila ${i} filtrada por datos inválidos:`, {
                    name,
                    logo,
                    isNameValid: !!name,
                    isLogoValid: !!logo,
                  })
                }
              }

              console.log(`Procesadas ${results.data.length} filas, obtenidos ${providers.length} proveedores válidos`)
              resolve(providers)
            } catch (error) {
              console.error("Error en el procesamiento del CSV:", error)
              resolve(fallbackProviders) // Usar datos de respaldo en caso de error
            }
          },
          error: (error) => {
            console.error("Error en Papa.parse:", error)
            resolve(fallbackProviders) // Usar datos de respaldo en caso de error
          },
        })
      } catch (error) {
        console.error("Error al iniciar el parsing del CSV:", error)
        resolve(fallbackProviders) // Usar datos de respaldo en caso de error
      }
    })
  } catch (error) {
    console.error("Error en fetchProvidersFromCSV:", error)
    return fallbackProviders // Usar datos de respaldo en caso de error
  }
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

// Datos de ejemplo para usar como respaldo
const fallbackProviders: Provider[] = [
  {
    id: 1,
    name: "BGH",
    logo: "/proveedores/generic-logo-placeholder.png",
    brands: "BGH, Philco",
    category: "electrodomesticos",
    website: "https://www.bgh.com.ar",
    description: "Empresa líder en tecnología y electrodomésticos en Argentina.",
  },
  {
    id: 2,
    name: "Electrolux",
    logo: "/proveedores/generic-logo-placeholder.png",
    brands: "Electrolux, White-Westinghouse",
    category: "electrodomesticos",
    website: "https://www.electrolux.com.ar",
    description: "Multinacional sueca especializada en electrodomésticos para el hogar y uso profesional.",
  },
  {
    id: 3,
    name: "Atma",
    logo: "/proveedores/generic-logo-placeholder.png",
    brands: "Atma",
    category: "electrodomesticos",
    website: "https://www.atma.com.ar",
    description: "Marca argentina de electrodomésticos con amplia variedad de productos para el hogar.",
  },
  {
    id: 4,
    name: "LG",
    logo: "/proveedores/generic-logo-placeholder.png",
    brands: "LG",
    category: "tecnologia",
    website: "https://www.lg.com/ar",
    description: "Empresa global de tecnología y electrodomésticos con innovación constante.",
  },
  {
    id: 5,
    name: "Philips",
    logo: "/proveedores/generic-logo-placeholder.png",
    brands: "Philips",
    category: "tecnologia",
    website: "https://www.philips.com.ar",
    description: "Compañía de tecnología diversificada, centrada en mejorar la vida de las personas.",
  },
  {
    id: 6,
    name: "Samsung",
    logo: "/proveedores/generic-logo-placeholder.png",
    brands: "Samsung",
    category: "tecnologia",
    website: "https://www.samsung.com/ar",
    description: "Líder mundial en tecnología electrónica y digital.",
  },
  {
    id: 7,
    name: "Whirlpool",
    logo: "/proveedores/generic-logo-placeholder.png",
    brands: "Whirlpool",
    category: "electrodomesticos",
    website: "https://www.whirlpool.com.ar",
    description: "Fabricante multinacional de electrodomésticos de línea blanca.",
  },
  {
    id: 8,
    name: "Oster",
    logo: "/proveedores/generic-logo-placeholder.png",
    brands: "Oster",
    category: "electrodomesticos",
    website: "https://www.oster.com.ar",
    description: "Especialistas en pequeños electrodomésticos para la cocina y el hogar.",
  },
]
