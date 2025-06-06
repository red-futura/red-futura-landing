import type { Metadata } from "next"
import { PAGE_TAGS } from "@/services/tags"

export const metadata: Metadata = {
  title: PAGE_TAGS.PROVEEDORES.title,
  description: PAGE_TAGS.PROVEEDORES.description,
  keywords: PAGE_TAGS.PROVEEDORES.keywords,
  openGraph: {
    title: "Proveedores | Red Futura | Grupo de Compras | Argentina",
    description:
      "Conoce a los proveedores que forman parte de Red Futura, el grupo de compras líder en electrónica, muebles y artículos para el hogar en Argentina.",
    url: "https://www.red-futura.com/proveedores",
    siteName: "Red Futura",
    locale: "es_AR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Proveedores | Red Futura | Grupo de Compras | Argentina",
    description:
      "Conoce a los proveedores que forman parte de Red Futura, el grupo de compras líder en electrónica, muebles y artículos para el hogar en Argentina.",
  },
}
