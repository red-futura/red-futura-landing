import type { Metadata } from "next"
import { PAGE_TAGS } from "@/services/tags"

export const metadata: Metadata = {
  title: PAGE_TAGS.INTEGRANTES.title,
  description: PAGE_TAGS.INTEGRANTES.description,
  keywords: PAGE_TAGS.INTEGRANTES.keywords,
  openGraph: {
    title: "Integrantes | Red Futura | Grupo de Compras | Argentina",
    description:
      "Descubre los más de 140 comercios que integran Red Futura, el grupo de compras líder en electrónica, muebles y artículos para el hogar en Argentina.",
    url: "https://www.red-futura.com/integrantes",
    siteName: "Red Futura",
    locale: "es_AR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Integrantes | Red Futura | Grupo de Compras | Argentina",
    description:
      "Descubre los más de 140 comercios que integran Red Futura, el grupo de compras líder en electrónica, muebles y artículos para el hogar en Argentina.",
  },
}
