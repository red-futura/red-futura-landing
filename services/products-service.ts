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

      if (csvProducts && csvProducts.length > 0) {
        // Group products by category
        const productsByCategory = new Map<string, ProductCSV[]>()

        csvProducts.forEach((product) => {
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

          categories.push({
            id: slug,
            title: categoryTitle,
            description: categoryDescription,
            products: products.map((p) => ({
              id: p.id,
              name: p.nombre,
              brand: p.proveedor,
              description: p.descripcion,
              image: p.imagen || "/assorted-products-display.png",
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
      return productCategories
    } catch (error) {
      console.error("Error getting product categories:", error)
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
      return allCategories.find((cat) => cat.id === categoryId) || null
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
      return productsCache
    }

    try {
      console.log("Obteniendo productos desde:", PRODUCTS_CSV_URL)
      const products = await fetchProductsFromCSV(PRODUCTS_CSV_URL)
      console.log(`Obtenidos ${products.length} productos`)

      // Guardar en caché para futuros usos
      productsCache = products

      return products
    } catch (error) {
      console.error("Error al obtener productos:", error)
      // Si hay un error, devolver un array vacío
      console.warn("No se pudieron cargar los productos desde el CSV")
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

      // Find all possible category names that map to this slug
      const possibleCategoryNames = Object.entries(categoryMapping)
        .filter(([_, value]) => value.slug === category)
        .map(([key]) => key)

      // If no mapping found, use the category as is
      if (possibleCategoryNames.length === 0) {
        possibleCategoryNames.push(category)
      }

      const filteredProducts = allProducts.filter((product) => {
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

    const csvText = await response.text()
    console.log("CSV obtenido, longitud:", csvText.length)

    // Log the first 200 characters to see what we're dealing with
    console.log("Primeros 200 caracteres del CSV:", csvText.substring(0, 200))

    // Verificar si el CSV está vacío o no es válido
    if (!csvText || csvText.trim().length === 0) {
      console.error("El CSV está vacío")
      return [] // Return empty array instead of throwing error
    }

    // Procesar el CSV con PapaParse
    return new Promise((resolve) => {
      Papa.parse(csvText, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          try {
            if (!results.data || results.data.length === 0) {
              console.log("No se encontraron datos en el CSV")
              resolve([]) // Return empty array
              return
            }

            // Detectar los nombres de las columnas
            const firstRow = results.data[0]
            const columnNames = Object.keys(firstRow)

            console.log("Nombres de columnas detectados:", columnNames)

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

            console.log("Columnas encontradas:", {
              categoriaCol,
              proveedorCol,
              nombreCol,
              descripcionCol,
              imagenCol,
            })

            // Verificar que se encontraron las columnas mínimas necesarias
            if (!categoriaCol && !nombreCol) {
              console.error("No se encontraron las columnas mínimas necesarias")
              resolve([]) // Return empty array
              return
            }

            // Transformar y filtrar los datos
            const products: ProductCSV[] = []

            for (let i = 0; i < results.data.length; i++) {
              const row = results.data[i]

              // Verificar que la fila tenga datos
              if (!row || typeof row !== "object") {
                console.log(`Fila ${i} inválida:`, row)
                continue
              }

              // Obtener los valores de las columnas
              // Si no se encontró la columna, usar valores predeterminados
              const categoria = categoriaCol ? row[categoriaCol] : "Sin categoría"
              const proveedor = proveedorCol ? row[proveedorCol] : ""
              const nombre = nombreCol ? row[nombreCol] : `Producto ${i + 1}`
              const descripcion = descripcionCol ? row[descripcionCol] : ""
              const imagen = imagenCol ? row[imagenCol] : ""

              // Verificar que los datos mínimos sean válidos
              if ((categoria || nombre) && (categoria !== "" || nombre !== "")) {
                // Procesar la URL de la imagen si existe
                let processedImage = imagen
                if (imagen && imagen.includes("drive.google.com")) {
                  processedImage = convertGoogleDriveUrl(imagen)
                }

                products.push({
                  id: i + 1,
                  categoria: String(categoria || "Sin categoría"),
                  proveedor: proveedor ? String(proveedor) : "",
                  nombre: String(nombre || `Producto ${i + 1}`),
                  descripcion: descripcion ? String(descripcion) : "",
                  imagen: processedImage || "",
                })
              } else {
                console.log(`Fila ${i} filtrada por datos inválidos:`, {
                  categoria,
                  nombre,
                  isCategoriaValid: !!categoria,
                  isNombreValid: !!nombre,
                })
              }
            }

            console.log(`Procesadas ${results.data.length} filas, obtenidos ${products.length} productos válidos`)
            resolve(products)
          } catch (error) {
            console.error("Error al procesar CSV:", error)
            resolve([]) // Return empty array
          }
        },
        error: (error) => {
          console.error("Error en Papa.parse:", error)
          resolve([]) // Return empty array
        },
      })
    })
  } catch (error) {
    console.error("Error en fetchProductsFromCSV:", error)
    return [] // Return empty array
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
        image: "/productos/iphone-15-pro-titanium.png",
      },
      {
        id: 2,
        name: "Samsung Galaxy S23 Ultra",
        brand: "Samsung",
        description: "Pantalla Dynamic AMOLED 2X, 256GB, cámara 200MP",
        image: "/productos/phantom-black-s23-ultra.png",
      },
      {
        id: 3,
        name: "Xiaomi 13T Pro",
        brand: "Xiaomi",
        description: "Pantalla AMOLED 144Hz, Dimensity 9200+, 512GB",
        image: "/productos/xiaomi-13t-pro-angled-view.png",
      },
      {
        id: 4,
        name: "Motorola Edge 40 Pro",
        brand: "Motorola",
        description: "Pantalla pOLED 165Hz, Snapdragon 8 Gen 2, 256GB",
        image: "/productos/motorola-edge-40-pro-hands-on.png",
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
        image: "/productos/modern-living-room-tv.png",
      },
      {
        id: 2,
        name: 'LED TV 43" Full HD',
        brand: "LG",
        description: "WebOS, Magic Remote, sonido Virtual Surround",
        image: "/productos/modern-living-room-led-tv.png",
      },
      {
        id: 3,
        name: 'OLED TV 65" 8K',
        brand: "Sony",
        description: "Procesador X1 Ultimate, Dolby Vision, Dolby Atmos",
        image: "/productos/modern-living-room-oled-tv.png",
      },
      {
        id: 4,
        name: 'Smart TV 50" Android TV',
        brand: "Philips",
        description: "Ambilight en 3 lados, HDR10+, Google Assistant",
        image: "/productos/android-tv-interface.png",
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
        image: "/productos/sleek-m2-on-desk.png",
      },
      {
        id: 2,
        name: "Lenovo ThinkPad X1 Carbon",
        brand: "Lenovo",
        description: "Intel Core i7, 16GB RAM, 512GB SSD, 14 pulgadas",
        image: "/productos/thinkpad-carbon-fiber.png",
      },
      {
        id: 3,
        name: 'iPad Pro 12.9"',
        brand: "Apple",
        description: "Chip M2, 256GB, Wi-Fi + Cellular, Liquid Retina XDR",
        image: "/productos/ipad-pro-on-desk.png",
      },
      {
        id: 4,
        name: "Samsung Galaxy Tab S9 Ultra",
        brand: "Samsung",
        description: "Snapdragon 8 Gen 2, 12GB RAM, 256GB, 14.6 pulgadas",
        image: "/productos/galaxy-tab-s9-ultra-on-desk.png",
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
        image: "/productos/portable-speaker-outdoor.png",
      },
      {
        id: 2,
        name: "Auriculares Inalámbricos",
        brand: "Sony",
        description: "Cancelación de ruido activa, 30h de batería",
        image: "/productos/focused-commuter.png",
      },
      {
        id: 3,
        name: "Home Theater 5.1 Canales",
        brand: "Samsung",
        description: "1000W de potencia, Bluetooth, HDMI ARC",
        image: "/productos/cozy-movie-night.png",
      },
      {
        id: 4,
        name: "Barra de Sonido con Subwoofer",
        brand: "Bose",
        description: "Dolby Digital, conexión óptica y HDMI",
        image: "/productos/sleek-soundbar-subwoofer.png",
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
        image: "/productos/modern-coffee-maker.png",
      },
      {
        id: 2,
        name: "Tostadora 2 Ranuras",
        brand: "Peabody",
        description: "7 niveles de tostado, bandeja para migas, 850W",
        image: "/productos/sleek-toaster.png",
      },
      {
        id: 3,
        name: "Licuadora de Mano",
        brand: "Atma",
        description: "600W, 5 velocidades, cuchillas de acero inoxidable",
        image: "/productos/modern-hand-blender.png",
      },
      {
        id: 4,
        name: "Freidora de Aire",
        brand: "Ultracomb",
        description: "3.5L, panel digital, 1500W, temporizador",
        image: "/productos/modern-air-fryer.png",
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
        image: "/productos/sleek-stainless-fridge.png",
      },
      {
        id: 2,
        name: "Lavarropas Automático 8kg",
        brand: "LG",
        description: "Múltiples programas de lavado, centrifugado 1200 rpm",
        image: "/productos/front-load-washer.png",
      },
      {
        id: 3,
        name: "Cocina a Gas 5 Hornallas",
        brand: "Whirlpool",
        description: "Encendido electrónico, horno con grill",
        image: "/productos/stainless-steel-gas-range.png",
      },
      {
        id: 4,
        name: "Lavavajillas 12 Cubiertos",
        brand: "Bosch",
        description: "Sistema EcoSilence, 5 programas de lavado",
        image: "/productos/modern-kitchen-dishwasher.png",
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
        image: "/productos/modern-split-ac-unit.png",
      },
      {
        id: 2,
        name: "Ventilador de Pie 5 Velocidades",
        brand: "Liliana",
        description: "Oscilante, altura regulable, temporizador",
        image: "/productos/modern-living-room-fan.png",
      },
      {
        id: 3,
        name: "Calefactor Eléctrico 2000W",
        brand: "Atma",
        description: "2 niveles de potencia, termostato regulable",
        image: "/productos/cozy-electric-heater.png",
      },
      {
        id: 4,
        name: "Aire Acondicionado Portátil",
        brand: "Philco",
        description: "3500 frigorías, control remoto, bajo ruido",
        image: "/productos/portable-ac-living-room.png",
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
        image: "/productos/modern-hair-styling.png",
      },
      {
        id: 2,
        name: "Plancha de Pelo Digital",
        brand: "Gama",
        description: "Placas de cerámica, temperatura ajustable hasta 230°C",
        image: "/productos/sleek-styling-tool.png",
      },
      {
        id: 3,
        name: "Afeitadora Eléctrica",
        brand: "Philips",
        description: "Uso en seco y húmedo, 60 minutos de autonomía",
        image: "/productos/cordless-electric-shaver.png",
      },
      {
        id: 4,
        name: "Depiladora IPL",
        brand: "Braun",
        description: "Tecnología de luz pulsada, 5 niveles de intensidad",
        image: "/productos/woman-using-ipl-device.png",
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
        image: "/productos/cozy-reclining-living-room.png",
      },
      {
        id: 2,
        name: "Mesa Comedor Extensible",
        brand: "Platinum",
        description: "Madera de pino, extensible para 6-8 personas",
        image: "/productos/modern-extendable-dinner.png",
      },
      {
        id: 3,
        name: "Placard 3 Puertas",
        brand: "Platinum",
        description: "Melamina, con estantes y cajonera",
        image: "/productos/modern-wardrobe-bedroom.png",
      },
      {
        id: 4,
        name: "Escritorio con Cajonera",
        brand: "Mica",
        description: "Melamina, 120x60cm, 3 cajones",
        image: "/productos/modern-home-office-desk.png",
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
        image: "/productos/plush-foam-comfort.png",
      },
      {
        id: 2,
        name: "Sommier y Colchón 2 Plazas",
        brand: "Suavestar",
        description: "Resortes pocket, pillow top, tela jackard",
        image: "/productos/platform-bed-storage.png",
      },
      {
        id: 3,
        name: "Colchón Springwall",
        brand: "Springwall",
        description: "King size, resortes individuales, euro top",
        image: "/productos/luxury-mattress-bedroom.png",
      },
      {
        id: 4,
        name: "Almohada Viscoelástica",
        brand: "Cannon",
        description: "Memory foam, antiácaros, funda lavable",
        image: "/productos/memory-foam-pillow.png",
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
        image: "/productos/cordless-drill-workbench.png",
      },
      {
        id: 2,
        name: 'Amoladora Angular 4.5"',
        brand: "DeWalt",
        description: "850W, 11000 rpm, empuñadura antivibraciones",
        image: "/productos/metal-fabrication-spark.png",
      },
      {
        id: 3,
        name: "Caja de Herramientas 90 Piezas",
        brand: "Stanley",
        description: "Incluye llaves, destornilladores y alicates",
        image: "/productos/organized-tool-collection.png",
      },
      {
        id: 4,
        name: "Hidrolavadora 1800W",
        brand: "Karcher",
        description: "130 bar, caudal 420 l/h, incluye accesorios",
        image: "/productos/cleaning-the-patio.png",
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
        image: "/productos/urban-commute.png",
      },
      {
        id: 2,
        name: 'Mountain Bike 29"',
        brand: "Vairo",
        description: "Suspensión delantera, frenos a disco hidráulicos",
        image: "/productos/mountain-biker-forest.png",
      },
      {
        id: 3,
        name: "Bicicleta Eléctrica Plegable",
        brand: "Specialized",
        description: "Autonomía 50km, motor 250W, batería de litio",
        image: "/productos/urban-commute-foldable-bike.png",
      },
      {
        id: 4,
        name: "Moto 125cc",
        brand: "Honda",
        description: "Económica, ideal para ciudad, bajo consumo",
        image: "/productos/urban-commuter.png",
      },
    ],
  },
]

export const getProducts = () => {
  return productCategories
}
