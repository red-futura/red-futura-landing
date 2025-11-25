import type { Metadata } from "next"
import { PAGE_TAGS } from "@/services/tags"

export const metadata: Metadata = {
  title: PAGE_TAGS.TERMINOS.title,
  description: PAGE_TAGS.TERMINOS.description,
  keywords: PAGE_TAGS.TERMINOS.keywords,
  openGraph: {
    title: "Términos y Condiciones | Red Futura",
    description:
      "Lee los términos y condiciones de uso del sitio web de Red Futura. Conoce tus derechos y responsabilidades al utilizar nuestros servicios.",
    url: "https://www.red-futura.com/terminos",
    siteName: "Red Futura",
    locale: "es_AR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Términos y Condiciones | Red Futura",
    description:
      "Lee los términos y condiciones de uso del sitio web de Red Futura. Conoce tus derechos y responsabilidades al utilizar nuestros servicios.",
  },
}
