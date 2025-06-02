import Papa from "papaparse"
import { convertGoogleDriveUrl } from "@/utils/image-utils"

// Interfaces for product data types
export interface Product {
  id: number
  name: string
  brand: string
  description?: string
  image: string
}

export interface ProductCategory {
  id: string
  title: string
  description: string
  products: Product[]
}

// Interface for product data from CSV
export interface ProductCSV {
  id: number
  categoria: string
  proveedor: string
  nombre: string
  descripcion: string
  imagen: string
}

// URL del CSV de Google Sheets para productos
const PRODUCTS_CSV_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vQgvu-vFxQZ83AOD1d7_j_5e3sYoGqnftG7l50MhBXghJDJBEkjtPw7YVzpu1Oy2IRvrpzIX2fGXOnV/pub?gid=0&single=true&output=csv"

// Caché en memoria para almacenar los datos una vez cargados
let productsCache: ProductCSV[] | null = null

// Actualizar el mapeo de categorías para incluir las nuevas categorías
const categoryMapping: Record<string, { slug: string; title: string; description: string }> = {
  celulares: {
    slug: "celulares",
    title: "Celulares",
    description: "Samsung, Motorola, Xiaomi, Realme, Iphone y mas",
  },
  "tv y video": {
    slug: "tv-video",
    title: "TV & Video",
    description: "Smart TV Noblex, Lg, Samsung, Philips, Enova, TCL, RCA, Philco, y mas!",
  },
  "tv-video": {
    slug: "tv-video",
    title: "TV & Video",
    description: "Smart TV Noblex, Lg, Samsung, Philips, Enova, TCL, RCA, Philco, y mas!",
  },
  "tv & video": {
    slug: "tv-video",
    title: "TV & Video",
    description: "Smart TV Noblex, Lg, Samsung, Philips, Enova, TCL, RCA, Philco, y mas!",
  },
  tecnologia: {
    slug: "tecnologia",
    title: "Tecnología",
    description: "Computacion, noteobokls, tablets, Smartwatches, y mas",
  },
  tecnología: {
    slug: "tecnologia",
    title: "Tecnología",
    description: "Computacion, noteobokls, tablets, Smartwatches, y mas",
  },
  audio: {
    slug: "audio",
    title: "Audio",
    description: "POArlatnes y audirculaers!",
  },
  electrodomesticos: {
    slug: "electrodomesticos-pequenos",
    title: "Electrodomésticos",
    description: "Liliana, PEabody, Eiffel, Atma, Yelmo, Ultracomb y mas!",
  },
  electrodomésticos: {
    slug: "electrodomesticos-pequenos",
    title: "Electrodomésticos",
    description: "Liliana, PEabody, Eiffel, Atma, Yelmo, Ultracomb y mas!",
  },
  "electro domesticos": {
    slug: "electrodomesticos-pequenos",
    title: "Electrodomésticos",
    description: "Liliana, PEabody, Eiffel, Atma, Yelmo, Ultracomb y mas!",
  },
  "electro domésticos": {
    slug: "electrodomesticos-pequenos",
    title: "Electrodomésticos",
    description: "Liliana, PEabody, Eiffel, Atma, Yelmo, Ultracomb y mas!",
  },
  "electrodomesticos pequeños": {
    slug: "electrodomesticos-pequenos",
    title: "Electrodomésticos",
    description: "Liliana, PEabody, Eiffel, Atma, Yelmo, Ultracomb y mas!",
  },
  "electrodomésticos pequeños": {
    slug: "electrodomesticos-pequenos",
    title: "Electrodomésticos",
    description: "Liliana, PEabody, Eiffel, Atma, Yelmo, Ultracomb y mas!",
  },
  lavado: {
    slug: "electrodomesticos",
    title: "Lavado",
    description: "Samsung, Whirpool, Drean, Enova, Philco y mas",
  },
  "lavado y secado": {
    slug: "electrodomesticos",
    title: "Lavado",
    description: "Samsung, Whirpool, Drean, Enova, Philco y mas",
  },
  lavarropas: {
    slug: "electrodomesticos",
    title: "Lavado",
    description: "Samsung, Whirpool, Drean, Enova, Philco y mas",
  },
  heladeras: {
    slug: "heladeras",
    title: "Heladeras",
    description: "Samsing, LG, Philco, Electrolux, Inerlo, y mas!",
  },
  cocinas: {
    slug: "cocinas",
    title: "Cocinas",
    description: "A gas, escorial, moretti, y mas",
  },
  climatizacion: {
    slug: "climatizacion",
    title: "Climatización",
    description: "Aires acondicionados, aircoolers y ventiladore",
  },
  climatización: {
    slug: "climatizacion",
    title: "Climatización",
    description: "Aires acondicionados, aircoolers y ventiladore",
  },
  "cuidado personal": {
    slug: "cuidado-personal",
    title: "Salud",
    description: "mquinas de afeitar, cordarolas de pelo, planchitas de pelo, secadores hy mas",
  },
  salud: {
    slug: "cuidado-personal",
    title: "Salud",
    description: "mquinas de afeitar, cordarolas de pelo, planchitas de pelo, secadores hy mas",
  },
  muebles: {
    slug: "muebles",
    title: "Muebles",
    description: "Placares, mesas, y mas",
  },
  "muebles y colchones": {
    slug: "muebles",
    title: "Muebles",
    description: "Placares, mesas, y mas",
  },
  colchones: {
    slug: "colchones",
    title: "Colchones",
    description: "Springawall",
  },
  herramientas: {
    slug: "herramientas",
    title: "Herramientas",
    description: "talados, amoladoras, solladoras, hidrolavadoras, y mas",
  },
  "bicicletas y motos": {
    slug: "bicicletas-motos",
    title: "Rodados",
    description: "biclceltas y motos, futura, top mega, venzo, y mas",
  },
  "bicicletas & motos": {
    slug: "bicicletas-motos",
    title: "Rodados",
    description: "biclceltas y motos, futura, top mega, venzo, y mas",
  },
  rodados: {
    slug: "bicicletas-motos",
    title: "Rodados",
    description: "biclceltas y motos, futura, top mega, venzo, y mas",
  },
}

// Actualizar el orden de categorías para incluir las nuevas
const categoryOrder = [
  "celulares",
  "tv-video",
  "tecnologia",
  "audio",
  "electrodomesticos-pequenos",
  "electrodomesticos",
  "heladeras",
  "cocinas",
  "climatizacion",
  "cuidado-personal",
  "muebles",
  "colchones",
  "herramientas",
  "bicicletas-motos",
]

/**
 * Servicio para obtener datos de productos
 */
export const ProductsService = {
  /**
   * Obtiene todas las categorías de productos con sus productos
   * @returns Promise con las categorías de productos
   */
  getProductCategories: async (): Promise<ProductCategory[]> => {
    try {
      // Try to get products from CSV first
      const csvProducts = await ProductsCSVService.getProducts()

      if (Array.isArray(csvProducts) && csvProducts.length > 0) {
        // Group products by category
        const productsByCategory = new Map<string, ProductCSV[]>()

        csvProducts.forEach((product) => {
          if (product && typeof product === "object" && product.categoria) {
            const categoryLower = product.categoria.toLowerCase()
            // Find the matching category in our mapping
            const categoryInfo = Object.entries(categoryMapping).find(
              ([key]) => key === categoryLower || key.replace(/\s+/g, "-") === categoryLower,
            )

            // Use the slug from our mapping or fallback to a normalized version of the category name
            const categorySlug = categoryInfo ? categoryInfo[1].slug : categoryLower.replace(/\s+/g, "-")

            if (!productsByCategory.has(categorySlug)) {
              productsByCategory.set(categorySlug, [])
            }

            productsByCategory.get(categorySlug)?.push(product)
          }
        })

        // Convert to ProductCategory format
        const categories: ProductCategory[] = []

        for (const [slug, products] of productsByCategory.entries()) {
          // Find the display name for this category
          const categoryEntry = Object.entries(categoryMapping).find(([_, value]) => value.slug === slug)
          const categoryTitle = categoryEntry
            ? categoryEntry[1].title
            : slug.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())

          const categoryDescription = categoryEntry ? categoryEntry[1].description : categoryTitle

          // Asegurar que products sea un array válido
          const safeProducts = Array.isArray(products) ? products : []

          categories.push({
            id: slug,
            title: categoryTitle,
            description: categoryDescription,
            products: safeProducts.map((p) => ({
              id: p.id || 0,
              name: p.nombre || "Producto sin nombre",
              brand: p.proveedor || "Sin marca",
              description: p.descripcion || "",
              image: p.imagen || "/placeholder.svg?height=200&width=200&text=Producto",
            })),
          })
        }

        // Sort categories to match the predefined order
        categories.sort((a, b) => {
          const indexA = categoryOrder.indexOf(a.id)
          const indexB = categoryOrder.indexOf(b.id)
          return (indexA === -1 ? 999 : indexA) - (indexB === -1 ? 999 : indexB)
        })

        return categories
      }

      // Fallback to static data if CSV is empty
      console.log("Usando datos estáticos de productos como fallback")
      return productCategories
    } catch (error) {
      console.error("Error getting product categories:", error)
      console.log("Usando datos estáticos de productos como fallback")
      return productCategories
    }
  },

  /**
   * Obtiene una categoría de productos por su ID
   * @param categoryId ID de la categoría
   * @returns Promise con la categoría de productos o null si no existe
   */
  getProductCategory: async (categoryId: string): Promise<ProductCategory | null> => {
    try {
      const allCategories = await ProductsService.getProductCategories()
      const safeCategories = Array.isArray(allCategories) ? allCategories : []
      return safeCategories.find((cat) => cat.id === categoryId) || null
    } catch (error) {
      console.error("Error getting product category:", error)
      return null
    }
  },
}

/**
 * Servicio para obtener datos de productos desde CSV
 */
export const ProductsCSVService = {
  /**
   * Obtiene todos los productos desde Google Sheets
   * @returns Promise con los productos
   */
  getProducts: async (): Promise<ProductCSV[]> => {
    // Si ya tenemos los datos en caché, los devolvemos directamente
    if (productsCache !== null) {
      console.log("Usando datos de productos desde caché en memoria")
      return Array.isArray(productsCache) ? productsCache : []
    }

    try {
      console.log("Intentando obtener productos desde CSV...")
      const products = await fetchProductsFromCSV(PRODUCTS_CSV_URL)
      console.log(`Obtenidos ${Array.isArray(products) ? products.length : 0} productos desde CSV`)

      // Guardar en caché para futuros usos
      productsCache = Array.isArray(products) ? products : []

      return productsCache
    } catch (error) {
      console.error("Error al obtener productos desde CSV:", error)
      console.log("Retornando array vacío, se usarán datos estáticos")
      // Si hay un error, devolver un array vacío para que se usen los datos estáticos
      return []
    }
  },

  /**
   * Obtiene productos por categoría
   * @param category Categoría de productos
   * @returns Promise con los productos de la categoría especificada
   */
  getProductsByCategory: async (category: string): Promise<ProductCSV[]> => {
    try {
      const allProducts = await ProductsCSVService.getProducts()
      const safeProducts = Array.isArray(allProducts) ? allProducts : []

      // Find all possible category names that map to this slug
      const possibleCategoryNames = Object.entries(categoryMapping)
        .filter(([_, value]) => value.slug === category)
        .map(([key]) => key)

      // If no mapping found, use the category as is
      if (possibleCategoryNames.length === 0) {
        possibleCategoryNames.push(category)
      }

      const filteredProducts = safeProducts.filter((product) => {
        if (!product || typeof product !== "object" || !product.categoria) {
          return false
        }
        const productCategory = product.categoria.toLowerCase()
        return possibleCategoryNames.some((name) => productCategory === name)
      })

      return filteredProducts
    } catch (error) {
      console.error("Error al filtrar productos por categoría:", error)
      return []
    }
  },
}

/**
 * Obtiene y procesa los datos de productos desde un CSV
 * @param url URL del CSV de Google Sheets
 * @returns Promise con los datos procesados
 */
async function fetchProductsFromCSV(url: string): Promise<ProductCSV[]> {
  try {
    console.log("Iniciando fetch del CSV desde:", url)

    // Crear un AbortController para timeout
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 10000) // 10 segundos timeout

    // Obtener el CSV con timeout y manejo de errores mejorado
    const response = await fetch(url, {
      signal: controller.signal,
      method: "GET",
      headers: {
        Accept: "text/csv,text/plain,*/*",
        "Cache-Control": "no-cache",
        Pragma: "no-cache",
      },
    }).catch((fetchError) => {
      clearTimeout(timeoutId)
      console.error("Error en fetch:", fetchError)
      throw new Error(`Error de red al obtener CSV: ${fetchError.message}`)
    })

    clearTimeout(timeoutId)

    if (!response) {
      throw new Error("No se recibió respuesta del servidor")
    }

    if (!response.ok) {
      console.error("Respuesta no exitosa:", {
        status: response.status,
        statusText: response.statusText,
        url: response.url,
      })
      throw new Error(`Error HTTP ${response.status}: ${response.statusText}`)
    }

    console.log("Respuesta exitosa, obteniendo texto...")
    const csvText = await response.text().catch((textError) => {
      console.error("Error al obtener texto de la respuesta:", textError)
      throw new Error(`Error al leer contenido CSV: ${textError.message}`)
    })

    console.log("CSV obtenido exitosamente, longitud:", csvText.length)

    // Verificar si el CSV está vacío o no es válido
    if (!csvText || csvText.trim().length === 0) {
      console.warn("El CSV está vacío o no contiene datos")
      return []
    }

    // Log de los primeros caracteres para debug
    console.log("Primeros 200 caracteres del CSV:", csvText.substring(0, 200))

    // Procesar el CSV con PapaParse
    return new Promise((resolve, reject) => {
      try {
        Papa.parse(csvText, {
          header: true,
          skipEmptyLines: true,
          transformHeader: (header) => header.trim(), // Limpiar espacios en headers
          complete: (results) => {
            try {
              console.log("Papa.parse completado:", {
                dataLength: results.data?.length || 0,
                errors: results.errors?.length || 0,
                meta: results.meta,
              })

              if (results.errors && results.errors.length > 0) {
                console.warn("Errores en Papa.parse:", results.errors)
              }

              if (!results.data || !Array.isArray(results.data) || results.data.length === 0) {
                console.log("No se encontraron datos válidos en el CSV")
                resolve([])
                return
              }

              // Detectar los nombres de las columnas
              const firstRow = results.data[0] as any
              const columnNames = Object.keys(firstRow || {})

              console.log("Columnas detectadas:", columnNames)

              // Buscar las columnas necesarias con más flexibilidad
              const categoriaCol = findColumn(columnNames, [
                "Categoria",
                "categoria",
                "Category",
                "category",
                "Categoría",
                "categoría",
                "Tipo",
                "tipo",
                "Type",
                "type",
              ])

              const proveedorCol = findColumn(columnNames, [
                "Proveedor",
                "proveedor",
                "Provider",
                "provider",
                "Marca",
                "marca",
                "Brand",
                "brand",
                "Fabricante",
                "fabricante",
              ])

              const nombreCol = findColumn(columnNames, [
                "Nombre",
                "nombre",
                "Name",
                "name",
                "Producto",
                "producto",
                "Título",
                "título",
                "Title",
                "title",
              ])

              const descripcionCol = findColumn(columnNames, [
                "Descripcion",
                "descripcion",
                "Description",
                "description",
                "Descripción",
                "descripción",
                "Detalle",
                "detalle",
                "Detail",
                "detail",
              ])

              const imagenCol = findColumn(columnNames, [
                "Imagen",
                "imagen",
                "Image",
                "image",
                "URL",
                "url",
                "Foto",
                "foto",
                "Photo",
                "photo",
                "Img",
                "img",
              ])

              console.log("Mapeo de columnas:", {
                categoriaCol,
                proveedorCol,
                nombreCol,
                descripcionCol,
                imagenCol,
              })

              // Verificar que se encontraron las columnas mínimas necesarias
              if (!categoriaCol && !nombreCol) {
                console.warn("No se encontraron columnas mínimas necesarias")
                resolve([])
                return
              }

              // Transformar y filtrar los datos
              const products: ProductCSV[] = []

              for (let i = 0; i < results.data.length; i++) {
                const row = results.data[i] as any

                // Verificar que la fila tenga datos
                if (!row || typeof row !== "object") {
                  continue
                }

                // Obtener los valores de las columnas
                const categoria = categoriaCol ? String(row[categoriaCol] || "").trim() : "Sin categoría"
                const proveedor = proveedorCol ? String(row[proveedorCol] || "").trim() : ""
                const nombre = nombreCol ? String(row[nombreCol] || "").trim() : `Producto ${i + 1}`
                const descripcion = descripcionCol ? String(row[descripcionCol] || "").trim() : ""
                const imagen = imagenCol ? String(row[imagenCol] || "").trim() : ""

                // Verificar que los datos mínimos sean válidos
                if (categoria && categoria !== "Sin categoría" && nombre && nombre !== `Producto ${i + 1}`) {
                  // Procesar la URL de la imagen si existe
                  let processedImage = imagen
                  if (imagen && imagen.includes("drive.google.com")) {
                    try {
                      processedImage = convertGoogleDriveUrl(imagen)
                    } catch (imageError) {
                      console.warn(`Error procesando imagen en fila ${i}:`, imageError)
                      processedImage = ""
                    }
                  }

                  products.push({
                    id: i + 1,
                    categoria,
                    proveedor,
                    nombre,
                    descripcion,
                    imagen: processedImage,
                  })
                }
              }

              console.log(
                `Procesamiento completado: ${products.length} productos válidos de ${results.data.length} filas`,
              )
              resolve(products)
            } catch (processingError) {
              console.error("Error procesando datos CSV:", processingError)
              resolve([])
            }
          },
          error: (parseError) => {
            console.error("Error en Papa.parse:", parseError)
            resolve([])
          },
        })
      } catch (parseSetupError) {
        console.error("Error configurando Papa.parse:", parseSetupError)
        resolve([])
      }
    })
  } catch (error) {
    console.error("Error general en fetchProductsFromCSV:", error)
    return []
  }
}

/**
 * Busca una columna en un array de nombres de columnas
 * @param columns Array de nombres de columnas
 * @param possibleNames Posibles nombres de la columna
 * @returns Nombre de la columna encontrada o undefined
 */
function findColumn(columns: string[], possibleNames: string[]): string | undefined {
  // First try exact matches
  for (const name of possibleNames) {
    const found = columns.find((col) => col.toLowerCase() === name.toLowerCase())
    if (found) return found
  }

  // Then try partial matches
  for (const name of possibleNames) {
    const found = columns.find((col) => col.toLowerCase().includes(name.toLowerCase()))
    if (found) return found
  }

  return undefined
}

// Datos de ejemplo para usar como respaldo
const productCategories: ProductCategory[] = [
  {
    id: "celulares",
    title: "Celulares",
    description: "Samsung, Motorola, Xiaomi, Realme, Iphone y mas",
    products: [
      {
        id: 1,
        name: "iPhone 15 Pro 256GB",
        brand: "Apple",
        description: "Pantalla Super Retina XDR, chip A17 Pro, cámara triple",
        image: "/placeholder.svg?height=200&width=200&text=iPhone",
      },
      {
        id: 2,
        name: "Samsung Galaxy S23 Ultra",
        brand: "Samsung",
        description: "Pantalla Dynamic AMOLED 2X, 256GB, cámara 200MP",
        image: "/placeholder.svg?height=200&width=200&text=Samsung",
      },
      {
        id: 3,
        name: "Xiaomi 13T Pro",
        brand: "Xiaomi",
        description: "Pantalla AMOLED 144Hz, Dimensity 9200+, 512GB",
        image: "/placeholder.svg?height=200&width=200&text=Xiaomi",
      },
      {
        id: 4,
        name: "Motorola Edge 40 Pro",
        brand: "Motorola",
        description: "Pantalla pOLED 165Hz, Snapdragon 8 Gen 2, 256GB",
        image: "/placeholder.svg?height=200&width=200&text=Motorola",
      },
    ],
  },
  {
    id: "tv-video",
    title: "TV & Video",
    description: "Smart TV Noblex, Lg, Samsung, Philips, Enova, TCL, RCA, Philco, y mas!",
    products: [
      {
        id: 1,
        name: 'Smart TV 55" 4K UHD',
        brand: "Samsung",
        description: "Procesador Crystal 4K, HDR, sistema Tizen",
        image: "/placeholder.svg?height=200&width=200&text=Smart+TV",
      },
      {
        id: 2,
        name: 'LED TV 43" Full HD',
        brand: "LG",
        description: "WebOS, Magic Remote, sonido Virtual Surround",
        image: "/placeholder.svg?height=200&width=200&text=LED+TV",
      },
      {
        id: 3,
        name: 'OLED TV 65" 8K',
        brand: "Sony",
        description: "Procesador X1 Ultimate, Dolby Vision, Dolby Atmos",
        image: "/placeholder.svg?height=200&width=200&text=OLED+TV",
      },
      {
        id: 4,
        name: 'Smart TV 50" Android TV',
        brand: "Philips",
        description: "Ambilight en 3 lados, HDR10+, Google Assistant",
        image: "/placeholder.svg?height=200&width=200&text=Android+TV",
      },
    ],
  },
  {
    id: "tecnologia",
    title: "Tecnología",
    description: "Computacion, noteobokls, tablets, Smartwatches, y mas",
    products: [
      {
        id: 1,
        name: "MacBook Air M2",
        brand: "Apple",
        description: "Chip M2, 8GB RAM, 256GB SSD, 13.6 pulgadas",
        image: "/placeholder.svg?height=200&width=200&text=MacBook",
      },
      {
        id: 2,
        name: "Lenovo ThinkPad X1 Carbon",
        brand: "Lenovo",
        description: "Intel Core i7, 16GB RAM, 512GB SSD, 14 pulgadas",
        image: "/placeholder.svg?height=200&width=200&text=ThinkPad",
      },
      {
        id: 3,
        name: 'iPad Pro 12.9"',
        brand: "Apple",
        description: "Chip M2, 256GB, Wi-Fi + Cellular, Liquid Retina XDR",
        image: "/placeholder.svg?height=200&width=200&text=iPad",
      },
      {
        id: 4,
        name: "Samsung Galaxy Tab S9 Ultra",
        brand: "Samsung",
        description: "Snapdragon 8 Gen 2, 12GB RAM, 256GB, 14.6 pulgadas",
        image: "/placeholder.svg?height=200&width=200&text=Galaxy+Tab",
      },
    ],
  },
  {
    id: "audio",
    title: "Audio",
    description: "POArlatnes y audirculaers!",
    products: [
      {
        id: 1,
        name: "Parlante Bluetooth Portátil",
        brand: "JBL",
        description: "12 horas de batería, resistente al agua IPX7",
        image: "/placeholder.svg?height=200&width=200&text=Parlante",
      },
      {
        id: 2,
        name: "Auriculares Inalámbricos",
        brand: "Sony",
        description: "Cancelación de ruido activa, 30h de batería",
        image: "/placeholder.svg?height=200&width=200&text=Auriculares",
      },
      {
        id: 3,
        name: "Home Theater 5.1 Canales",
        brand: "Samsung",
        description: "1000W de potencia, Bluetooth, HDMI ARC",
        image: "/placeholder.svg?height=200&width=200&text=Home+Theater",
      },
      {
        id: 4,
        name: "Barra de Sonido con Subwoofer",
        brand: "Bose",
        description: "Dolby Digital, conexión óptica y HDMI",
        image: "/placeholder.svg?height=200&width=200&text=Soundbar",
      },
    ],
  },
  {
    id: "electrodomesticos-pequenos",
    title: "Electrodomésticos",
    description: "Liliana, PEabody, Eiffel, Atma, Yelmo, Ultracomb y mas!",
    products: [
      {
        id: 1,
        name: "Cafetera Eléctrica",
        brand: "Liliana",
        description: "12 tazas, filtro permanente, función mantener caliente",
        image: "/placeholder.svg?height=200&width=200&text=Cafetera",
      },
      {
        id: 2,
        name: "Tostadora 2 Ranuras",
        brand: "Peabody",
        description: "7 niveles de tostado, bandeja para migas, 850W",
        image: "/placeholder.svg?height=200&width=200&text=Tostadora",
      },
      {
        id: 3,
        name: "Licuadora de Mano",
        brand: "Atma",
        description: "600W, 5 velocidades, cuchillas de acero inoxidable",
        image: "/placeholder.svg?height=200&width=200&text=Licuadora",
      },
      {
        id: 4,
        name: "Freidora de Aire",
        brand: "Ultracomb",
        description: "3.5L, panel digital, 1500W, temporizador",
        image: "/placeholder.svg?height=200&width=200&text=Freidora",
      },
    ],
  },
  {
    id: "electrodomesticos",
    title: "Lavado",
    description: "Samsung, Whirpool, Drean, Enova, Philco y mas",
    products: [
      {
        id: 1,
        name: "Heladera No Frost 400L",
        brand: "Samsung",
        description: "Tecnología No Frost, ahorro energético A++",
        image: "/placeholder.svg?height=200&width=200&text=Heladera",
      },
      {
        id: 2,
        name: "Lavarropas Automático 8kg",
        brand: "LG",
        description: "Múltiples programas de lavado, centrifugado 1200 rpm",
        image: "/placeholder.svg?height=200&width=200&text=Lavarropas",
      },
      {
        id: 3,
        name: "Cocina a Gas 5 Hornallas",
        brand: "Whirlpool",
        description: "Encendido electrónico, horno con grill",
        image: "/placeholder.svg?height=200&width=200&text=Cocina",
      },
      {
        id: 4,
        name: "Lavavajillas 12 Cubiertos",
        brand: "Bosch",
        description: "Sistema EcoSilence, 5 programas de lavado",
        image: "/placeholder.svg?height=200&width=200&text=Lavavajillas",
      },
    ],
  },
  {
    id: "climatizacion",
    title: "Climatización",
    description: "Aires acondicionados, aircoolers y ventiladore",
    products: [
      {
        id: 1,
        name: "Aire Acondicionado Split 3200F",
        brand: "BGH",
        description: "Frío/Calor, tecnología Inverter, bajo consumo",
        image: "/placeholder.svg?height=200&width=200&text=Aire+Split",
      },
      {
        id: 2,
        name: "Ventilador de Pie 5 Velocidades",
        brand: "Liliana",
        description: "Oscilante, altura regulable, temporizador",
        image: "/placeholder.svg?height=200&width=200&text=Ventilador",
      },
      {
        id: 3,
        name: "Calefactor Eléctrico 2000W",
        brand: "Atma",
        description: "2 niveles de potencia, termostato regulable",
        image: "/placeholder.svg?height=200&width=200&text=Calefactor",
      },
      {
        id: 4,
        name: "Aire Acondicionado Portátil",
        brand: "Philco",
        description: "3500 frigorías, control remoto, bajo ruido",
        image: "/placeholder.svg?height=200&width=200&text=Aire+Portátil",
      },
    ],
  },
  {
    id: "cuidado-personal",
    title: "Salud",
    description: "mquinas de afeitar, cordarolas de pelo, planchitas de pelo, secadores hy mas",
    products: [
      {
        id: 1,
        name: "Secador de Pelo Profesional",
        brand: "Remington",
        description: "2200W, tecnología iónica, 3 temperaturas",
        image: "/placeholder.svg?height=200&width=200&text=Secador",
      },
      {
        id: 2,
        name: "Plancha de Pelo Digital",
        brand: "Gama",
        description: "Placas de cerámica, temperatura ajustable hasta 230°C",
        image: "/placeholder.svg?height=200&width=200&text=Plancha",
      },
      {
        id: 3,
        name: "Afeitadora Eléctrica",
        brand: "Philips",
        description: "Uso en seco y húmedo, 60 minutos de autonomía",
        image: "/placeholder.svg?height=200&width=200&text=Afeitadora",
      },
      {
        id: 4,
        name: "Depiladora IPL",
        brand: "Braun",
        description: "Tecnología de luz pulsada, 5 niveles de intensidad",
        image: "/placeholder.svg?height=200&width=200&text=Depiladora",
      },
    ],
  },
  {
    id: "muebles",
    title: "Muebles",
    description: "Placares, mesas, y mas",
    products: [
      {
        id: 1,
        name: "Sofá 3 Cuerpos Reclinable",
        brand: "Divanlito",
        description: "Tapizado en ecocuero, sistema reclinable manual",
        image: "/placeholder.svg?height=200&width=200&text=Sofá",
      },
      {
        id: 2,
        name: "Mesa Comedor Extensible",
        brand: "Platinum",
        description: "Madera de pino, extensible para 6-8 personas",
        image: "/placeholder.svg?height=200&width=200&text=Mesa",
      },
      {
        id: 3,
        name: "Placard 3 Puertas",
        brand: "Platinum",
        description: "Melamina, con estantes y cajonera",
        image: "/placeholder.svg?height=200&width=200&text=Placard",
      },
      {
        id: 4,
        name: "Escritorio con Cajonera",
        brand: "Mica",
        description: "Melamina, 120x60cm, 3 cajones",
        image: "/placeholder.svg?height=200&width=200&text=Escritorio",
      },
    ],
  },
  {
    id: "colchones",
    title: "Colchones",
    description: "Springawall",
    products: [
      {
        id: 1,
        name: "Colchón de Espuma Alta Densidad",
        brand: "Piero",
        description: "2 plazas, 30kg/m³, altura 24cm",
        image: "/placeholder.svg?height=200&width=200&text=Colchón",
      },
      {
        id: 2,
        name: "Sommier y Colchón 2 Plazas",
        brand: "Suavestar",
        description: "Resortes pocket, pillow top, tela jackard",
        image: "/placeholder.svg?height=200&width=200&text=Sommier",
      },
      {
        id: 3,
        name: "Colchón Springwall",
        brand: "Springwall",
        description: "King size, resortes individuales, euro top",
        image: "/placeholder.svg?height=200&width=200&text=Springwall",
      },
      {
        id: 4,
        name: "Almohada Viscoelástica",
        brand: "Cannon",
        description: "Memory foam, antiácaros, funda lavable",
        image: "/placeholder.svg?height=200&width=200&text=Almohada",
      },
    ],
  },
  {
    id: "herramientas",
    title: "Herramientas",
    description: "talados, amoladoras, solladoras, hidrolavadoras, y mas",
    products: [
      {
        id: 1,
        name: "Taladro Percutor 13mm",
        brand: "Bosch",
        description: "800W, velocidad variable, incluye maletín",
        image: "/placeholder.svg?height=200&width=200&text=Taladro",
      },
      {
        id: 2,
        name: 'Amoladora Angular 4.5"',
        brand: "DeWalt",
        description: "850W, 11000 rpm, empuñadura antivibraciones",
        image: "/placeholder.svg?height=200&width=200&text=Amoladora",
      },
      {
        id: 3,
        name: "Caja de Herramientas 90 Piezas",
        brand: "Stanley",
        description: "Incluye llaves, destornilladores y alicates",
        image: "/placeholder.svg?height=200&width=200&text=Herramientas",
      },
      {
        id: 4,
        name: "Hidrolavadora 1800W",
        brand: "Karcher",
        description: "130 bar, caudal 420 l/h, incluye accesorios",
        image: "/placeholder.svg?height=200&width=200&text=Hidrolavadora",
      },
    ],
  },
  {
    id: "bicicletas-motos",
    title: "Rodados",
    description: "biclceltas y motos, futura, top mega, venzo, y mas",
    products: [
      {
        id: 1,
        name: "Bicicleta Urbana Rodado 28",
        brand: "Olmo",
        description: "Cuadro de aluminio, 7 velocidades Shimano",
        image: "/placeholder.svg?height=200&width=200&text=Bicicleta",
      },
      {
        id: 2,
        name: 'Mountain Bike 29"',
        brand: "Vairo",
        description: "Suspensión delantera, frenos a disco hidráulicos",
        image: "/placeholder.svg?height=200&width=200&text=Mountain+Bike",
      },
      {
        id: 3,
        name: "Bicicleta Eléctrica Plegable",
        brand: "Specialized",
        description: "Autonomía 50km, motor 250W, batería de litio",
        image: "/placeholder.svg?height=200&width=200&text=Bici+Eléctrica",
      },
      {
        id: 4,
        name: "Moto 125cc",
        brand: "Honda",
        description: "Económica, ideal para ciudad, bajo consumo",
        image: "/placeholder.svg?height=200&width=200&text=Moto",
      },
    ],
  },
]

export const getProducts = () => {
  return productCategories
}
