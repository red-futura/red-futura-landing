// Definición centralizada de categorías de productos
export const productCategories = [
  { name: "Ver todos", slug: "productos" },
  { name: "Celulares", slug: "celulares" },
  { name: "TV & Video", slug: "tv-video" },
  { name: "Tecnología", slug: "tecnologia" },
  { name: "Audio", slug: "audio" },
  { name: "Electrodomésticos", slug: "electrodomesticos-pequenos" },
  { name: "Lavado", slug: "electrodomesticos" },
  { name: "Heladeras", slug: "heladeras" },
  { name: "Cocinas", slug: "cocinas" },
  { name: "Climatización", slug: "climatizacion" },
  { name: "Salud", slug: "cuidado-personal" },
  { name: "Muebles", slug: "muebles" },
  { name: "Colchones", slug: "colchones" },
  { name: "Herramientas", slug: "herramientas" },
  { name: "Rodados", slug: "bicicletas-motos" },
]

// Función para obtener una categoría por su slug
export function getCategoryBySlug(slug: string) {
  return productCategories.find((category) => category.slug === slug)
}

// Función para obtener todas las categorías excepto "Ver todos"
export function getProductCategories() {
  return productCategories.slice(1)
}
