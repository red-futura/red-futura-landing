"use client"

import { useContactModal } from "@/contexts/contact-modal-context"
import OptimizedImage from "@/components/shared/optimized-image"
import type { Product } from "@/services/products-service"

interface ProductSectionProps {
  title: string
  description: string
  products: Product[]
  sectionId: string
}

export default function ProductSection({ title, description, products = [], sectionId }: ProductSectionProps) {
  const { openModal } = useContactModal()

  // Asegurar que products sea siempre un array
  const safeProducts = Array.isArray(products) ? products : []

  if (safeProducts.length === 0) {
    return null
  }

  return (
    <section id={sectionId} className="mb-16 scroll-mt-24">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-redfutura-blue mb-3">{title}</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">{description}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {safeProducts.map((product) => (
          <div key={`${sectionId}-${product.id}`} className="product-card-container">
            <div className="product-image-container">
              <OptimizedImage
                src={product.image || "/placeholder.svg?height=200&width=200&text=Producto"}
                alt={product.name || "Producto"}
                fill
                className="object-contain"
                containerClassName="h-full w-full"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                quality={75}
              />
            </div>
            <div className="product-info-container">
              <p className="product-brand">{product.brand || "Sin marca"}</p>
              <h3 className="product-name">{product.name || "Producto sin nombre"}</h3>
              <p className="product-description">{product.description || "Sin descripción disponible"}</p>
              <button onClick={openModal} className="product-button">
                Consultar precio
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
