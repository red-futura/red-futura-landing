"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { scrollToSection } from "@/utils/scroll-utils"

// Datos de categorías con iconos
const productCategories = [
  {
    id: "celulares",
    title: "Celulares",
    icon: "/icons/celular.webp",
  },
  {
    id: "tv-video",
    title: "TV & Video",
    icon: "/icons/tv.webp",
  },
  {
    id: "tecnologia",
    title: "Tecnología",
    icon: "/icons/compu.webp",
  },
  {
    id: "audio",
    title: "Audio",
    icon: "/icons/audio.webp",
  },
  {
    id: "electrodomesticos-pequenos",
    title: "Electrodomésticos",
    shortTitle: "Electro",
    icon: "/icons/electrodomesticos.webp",
  },
  {
    id: "electrodomesticos",
    title: "Lavado",
    icon: "/icons/lavadora.webp",
  },
  {
    id: "heladeras",
    title: "Heladeras",
    icon: "/icons/heladera.webp",
  },
  {
    id: "cocinas",
    title: "Cocinas",
    icon: "/icons/cocina.webp",
  },
  {
    id: "climatizacion",
    title: "Climatización",
    shortTitle: "Clima",
    icon: "/icons/aire.webp",
  },
  {
    id: "cuidado-personal",
    title: "Salud",
    icon: "/icons/cuidado-personal.webp",
  },
  {
    id: "muebles",
    title: "Muebles",
    icon: "/icons/silla.webp",
  },
  {
    id: "colchones",
    title: "Colchones",
    icon: "/icons/colchon.webp",
  },
  {
    id: "herramientas",
    title: "Herramientas",
    shortTitle: "Herram.",
    icon: "/icons/taladro.webp",
  },
  {
    id: "bicicletas-motos",
    title: "Rodados",
    icon: "/icons/bicicleta.webp",
  },
]

export default function ProductCategories() {
  const [mounted, setMounted] = useState(false)
  const [categoriesLoaded, setCategoriesLoaded] = useState(false)

  useEffect(() => {
    setMounted(true)

    // Simular carga de categorías
    const loadCategories = setTimeout(() => {
      setCategoriesLoaded(true)
    }, 1200) // Aumentamos el tiempo para que se note mejor la carga

    return () => clearTimeout(loadCategories)
  }, [])

  // No renderizar hasta que el componente esté montado en el cliente
  if (!mounted) {
    return (
      <div className="py-8">
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-redfutura-blue"></div>
        </div>
      </div>
    )
  }

  // Mostrar loading mientras se cargan las categorías - SOLO RUEDITA
  if (!categoriesLoaded) {
    return (
      <div className="py-8">
        <div className="content-container">
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-redfutura-blue"></div>
          </div>
        </div>
      </div>
    )
  }

  const handleCategoryClick = (categoryId: string) => {
    // Solo permitir click si las categorías están completamente cargadas
    if (categoriesLoaded) {
      scrollToSection(categoryId)
    }
  }

  const getDisplayText = (category: any, screenSize: "mobile" | "tablet" | "desktop") => {
    // Nivel 3 (móvil): siempre texto corto si existe
    if (screenSize === "mobile") {
      return category.shortTitle || category.title
    }
    // Nivel 2 (tablet): texto corto para categorías largas
    if (screenSize === "tablet") {
      return category.shortTitle || category.title
    }
    // Nivel 1 (desktop): texto completo
    return category.title
  }

  return (
    <div className="py-8">
      <div className="content-container">
        {/* Nivel 1: Desktop - 2 renglones, texto largo, tamaño normal */}
        <div className="hidden xl:grid grid-cols-7 gap-4">
          {productCategories.map((category, index) => (
            <div
              key={category.id}
              className={`transform transition-all duration-300 ease-out ${
                categoriesLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{
                willChange: "transform, opacity",
                transitionDelay: `${index * 50}ms`,
              }}
            >
              <button
                onClick={() => handleCategoryClick(category.id)}
                disabled={!categoriesLoaded}
                className={`group flex flex-col items-center p-4 bg-white rounded-xl shadow-sm transition-all duration-300 border border-gray-100 w-full ${
                  categoriesLoaded
                    ? "hover:shadow-md hover:border-redfutura-blue/20 cursor-pointer"
                    : "cursor-not-allowed opacity-75"
                }`}
              >
                <div className="w-14 h-14 mb-3 flex items-center justify-center">
                  <Image
                    src={category.icon || "/placeholder.svg"}
                    alt={category.title}
                    width={56}
                    height={56}
                    className={`w-full h-full object-contain transition-transform duration-300 ${
                      categoriesLoaded ? "group-hover:scale-110" : ""
                    }`}
                  />
                </div>
                <span
                  className={`text-xs font-medium text-center leading-tight transition-colors ${
                    categoriesLoaded ? "text-redfutura-blue group-hover:text-redfutura-red" : "text-gray-400"
                  }`}
                >
                  {getDisplayText(category, "desktop")}
                </span>
              </button>
            </div>
          ))}
        </div>

        {/* Nivel 2: Tablet - 3 renglones, texto corto, tamaño medio */}
        <div className="hidden md:grid xl:hidden grid-cols-5 gap-3">
          {productCategories.map((category, index) => (
            <div
              key={category.id}
              className={`transform transition-all duration-300 ease-out ${
                categoriesLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{
                willChange: "transform, opacity",
                transitionDelay: `${index * 40}ms`,
              }}
            >
              <button
                onClick={() => handleCategoryClick(category.id)}
                disabled={!categoriesLoaded}
                className={`group flex flex-col items-center p-3 bg-white rounded-xl shadow-sm transition-all duration-300 border border-gray-100 w-full ${
                  categoriesLoaded
                    ? "hover:shadow-md hover:border-redfutura-blue/20 cursor-pointer"
                    : "cursor-not-allowed opacity-75"
                }`}
              >
                <div className="w-12 h-12 mb-2 flex items-center justify-center">
                  <Image
                    src={category.icon || "/placeholder.svg"}
                    alt={category.title}
                    width={48}
                    height={48}
                    className={`w-full h-full object-contain transition-transform duration-300 ${
                      categoriesLoaded ? "group-hover:scale-110" : ""
                    }`}
                  />
                </div>
                <span
                  className={`text-xs font-medium text-center leading-tight transition-colors ${
                    categoriesLoaded ? "text-redfutura-blue group-hover:text-redfutura-red" : "text-gray-400"
                  }`}
                >
                  {getDisplayText(category, "tablet")}
                </span>
              </button>
            </div>
          ))}
        </div>

        {/* Nivel 3: Móvil - 3 renglones, iconos chicos, texto y letra más pequeños */}
        <div className="grid md:hidden grid-cols-3 gap-2">
          {productCategories.map((category, index) => (
            <div
              key={category.id}
              className={`transform transition-all duration-300 ease-out ${
                categoriesLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{
                willChange: "transform, opacity",
                transitionDelay: `${index * 30}ms`,
              }}
            >
              <button
                onClick={() => handleCategoryClick(category.id)}
                disabled={!categoriesLoaded}
                className={`group flex flex-col items-center p-2 bg-white rounded-lg shadow-sm transition-all duration-300 border border-gray-100 w-full ${
                  categoriesLoaded
                    ? "hover:shadow-md hover:border-redfutura-blue/20 cursor-pointer"
                    : "cursor-not-allowed opacity-75"
                }`}
              >
                <div className="w-8 h-8 mb-1 flex items-center justify-center">
                  <Image
                    src={category.icon || "/placeholder.svg"}
                    alt={category.title}
                    width={32}
                    height={32}
                    className={`w-full h-full object-contain transition-transform duration-300 ${
                      categoriesLoaded ? "group-hover:scale-110" : ""
                    }`}
                  />
                </div>
                <span
                  className={`text-[10px] font-medium text-center leading-tight transition-colors ${
                    categoriesLoaded ? "text-redfutura-blue group-hover:text-redfutura-red" : "text-gray-400"
                  }`}
                >
                  {getDisplayText(category, "mobile")}
                </span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
