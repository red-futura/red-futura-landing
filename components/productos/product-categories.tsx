"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { productCategories } from "@/utils/product-categories"
import { scrollToSection } from "@/utils/scroll-utils"

export default function ProductCategories() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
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

  return (
    <div className="py-8">
      <div className="content-container">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-redfutura-blue">Categorías de Productos</h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
          {Array.isArray(productCategories) &&
            productCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => handleCategoryClick(category.id)}
                className="group flex flex-col items-center p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 hover:border-redfutura-blue/20"
              >
                <div className="w-12 h-12 sm:w-16 sm:h-16 mb-3 flex items-center justify-center">
                  <Image
                    src={category.icon || "/placeholder.svg"}
                    alt={category.title}
                    width={48}
                    height={48}
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <span className="text-xs sm:text-sm font-medium text-redfutura-blue text-center leading-tight group-hover:text-redfutura-red transition-colors">
                  {category.title}
                </span>
              </button>
            ))}
        </div>
      </div>
    </div>
  )
}
