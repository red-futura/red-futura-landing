"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import Image from "next/image"
import { scrollToSection } from "@/utils/scroll-utils"

const categories = [
  {
    id: 1,
    name: "Celulares",
    slug: "celulares",
    icon: "/icons/celular.webp",
  },
  {
    id: 2,
    name: "TV & Video",
    slug: "tv-video",
    icon: "/icons/tv.webp",
  },
  {
    id: 3,
    name: "Tecnología",
    slug: "tecnologia",
    icon: "/icons/compu.webp",
  },
  {
    id: 4,
    name: "Audio",
    slug: "audio",
    icon: "/icons/audio.webp",
  },
  {
    id: 5,
    name: "Electrodomésticos",
    slug: "electrodomesticos-pequenos",
    icon: "/icons/electrodomesticos.webp",
  },
  {
    id: 6,
    name: "Lavado",
    slug: "electrodomesticos",
    icon: "/icons/lavadora.webp",
  },
  {
    id: 7,
    name: "Heladeras",
    slug: "heladeras",
    icon: "/icons/heladera.webp",
  },
  {
    id: 8,
    name: "Cocinas",
    slug: "cocinas",
    icon: "/icons/cocina.webp",
  },
  {
    id: 9,
    name: "Climatización",
    slug: "climatizacion",
    icon: "/icons/aire.webp",
  },
  {
    id: 10,
    name: "Salud",
    slug: "cuidado-personal",
    icon: "/icons/cuidado-personal.webp",
  },
  {
    id: 11,
    name: "Muebles",
    slug: "muebles",
    icon: "/icons/silla.webp",
  },
  {
    id: 12,
    name: "Colchones",
    slug: "colchones",
    icon: "/icons/colchon.webp",
  },
  {
    id: 13,
    name: "Herramientas",
    slug: "herramientas",
    icon: "/icons/taladro.webp",
  },
  {
    id: 14,
    name: "Rodados",
    slug: "bicicletas-motos",
    icon: "/icons/bicicleta.webp",
  },
]

// Exportar las categorías para que puedan ser usadas en otros componentes
export const productCategories = categories

// Dividir las categorías en filas según el tamaño de pantalla
const getCategoryRows = (screenSize) => {
  if (screenSize === "small") {
    // Para pantallas pequeñas: 3 filas (5-5-4)
    return [
      categories.slice(0, 5), // Primera fila: 5 categorías
      categories.slice(5, 10), // Segunda fila: 5 categorías
      categories.slice(10), // Tercera fila: 4 categorías
    ]
  } else {
    // Para pantallas medianas y grandes: 2 filas
    const midpoint = Math.ceil(categories.length / 2)
    return [
      categories.slice(0, midpoint), // Primera fila
      categories.slice(midpoint), // Segunda fila
    ]
  }
}

export default function ProductCategories() {
  const [screenSize, setScreenSize] = useState("large")
  const containerRef = useRef(null)
  const [containerWidth, setContainerWidth] = useState(0)

  // Detectar tamaño de pantalla y ancho del contenedor
  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth
      if (width < 640) {
        setScreenSize("small") // Pequeño (3 filas)
      } else if (width < 1024) {
        setScreenSize("medium") // Mediano (2 filas)
      } else {
        setScreenSize("large") // Grande (2 filas)
      }

      // Actualizar el ancho del contenedor
      if (containerRef.current) {
        setContainerWidth(containerRef.current.offsetWidth)
      }
    }

    checkScreenSize()
    window.addEventListener("resize", checkScreenSize)
    return () => window.removeEventListener("resize", checkScreenSize)
  }, [])

  // Función para manejar el scroll a la sección
  const handleScrollToSection = useCallback((slug) => {
    scrollToSection(slug)
  }, [])

  // Determinar el tamaño de los iconos según el tamaño de pantalla
  const getIconSize = () => {
    switch (screenSize) {
      case "small":
        return 32 // Pequeño para pantallas pequeñas
      case "medium":
        return 40 // Mediano para pantallas medianas
      default:
        return 50 // Normal para pantallas grandes
    }
  }

  // Obtener las filas de categorías según el tamaño de pantalla
  const categoryRows = getCategoryRows(screenSize)

  // Encontrar el número máximo de categorías en una fila
  const maxCategoriesInRow = Math.max(...categoryRows.map((row) => row.length))

  // Calcular el ancho de cada categoría basado en el número máximo de categorías
  const categoryWidth = containerWidth > 0 ? containerWidth / maxCategoriesInRow : 0

  return (
    <div className="py-2 w-full" ref={containerRef}>
      {containerWidth > 0 && (
        <>
          {/* Renderizar cada fila de categorías */}
          {categoryRows.map((row, rowIndex) => (
            <div key={`row-${rowIndex}`} className="w-full mb-3">
              <div className="flex justify-start w-full">
                {row.map((category) => (
                  <button
                    id={`cat-btn-${category.slug}`}
                    key={category.id}
                    onClick={() => handleScrollToSection(category.slug)}
                    className="flex flex-col items-center justify-center !rounded-md transition-all hover:bg-redfutura-blue hover:bg-opacity-5"
                    style={{
                      width: `${categoryWidth}px`,
                    }}
                  >
                    <div className="relative mb-1 flex justify-center">
                      <Image
                        src={category.icon || "/placeholder.svg"}
                        alt={category.name}
                        width={getIconSize()}
                        height={getIconSize()}
                        className="object-contain mix-blend-multiply"
                        style={{ backgroundColor: "transparent" }}
                      />
                    </div>
                    <span
                      className={`text-center whitespace-normal leading-tight text-redfutura-blue-dark ${
                        screenSize === "small" ? "text-[10px]" : "text-xs"
                      }`}
                      style={{
                        maxWidth: "90%",
                      }}
                    >
                      {category.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </>
      )}
    </div>
  )
}
