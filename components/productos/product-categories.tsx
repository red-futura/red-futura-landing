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
    shortTitle: "Electro", // Título corto para pantallas pequeñas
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
  const [isSmallScreen, setIsSmallScreen] = useState(false)

  useEffect(() => {
    setMounted(true)

    const checkScreenSize = () => {
      setIsSmallScreen(window.innerWidth < 640) // sm breakpoint
    }

    checkScreenSize()
    window.addEventListener("resize", checkScreenSize)

    return () => window.removeEventListener("resize", checkScreenSize)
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

  const handleCategoryClick = (categoryId: string) => {
    scrollToSection(categoryId)
  }

  const getDisplayTitle = (category: any) => {
    return isSmallScreen && category.shortTitle ? category.shortTitle : category.title
  }

  return (
    <div className="py-8">
      <div className="content-container">
        <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-7 gap-3 md:gap-4">
          {productCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => handleCategoryClick(category.id)}
              className="group flex flex-col items-center p-2 md:p-3 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 hover:border-redfutura-blue/20"
            >
              <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 mb-2 flex items-center justify-center">
                <Image
                  src={category.icon || "/placeholder.svg"}
                  alt={category.title}
                  width={48}
                  height={48}
                  className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <span className="text-[10px] sm:text-xs font-medium text-redfutura-blue text-center leading-tight group-hover:text-redfutura-red transition-colors">
                {getDisplayTitle(category)}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
