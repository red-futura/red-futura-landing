import type React from "react"
import Image from "next/image"

interface ProductCategory {
  icon: string
  name: string
}

interface ProductCategoriesProps {
  categories: ProductCategory[]
}

const ProductCategories: React.FC<ProductCategoriesProps> = ({ categories }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
      {categories.map((category, index) => (
        <div key={index} className="text-center">
          <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto mb-2 sm:mb-3 flex items-center justify-center">
            <Image
              src={category.icon || "/placeholder.svg"}
              alt={category.name}
              width={56}
              height={56}
              className="w-10 h-10 sm:w-12 sm:h-12 object-contain"
            />
          </div>
          <h3 className="text-xs sm:text-xs font-medium text-redfutura-blue-dark">{category.name}</h3>
        </div>
      ))}
    </div>
  )
}

export default ProductCategories
