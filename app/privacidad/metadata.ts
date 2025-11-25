import type { Metadata } from "next"
import { PAGE_TAGS } from "@/services/tags"

export const metadata: Metadata = {
  title: PAGE_TAGS.PRIVACIDAD.title,
  description: PAGE_TAGS.PRIVACIDAD.description,
  keywords: PAGE_TAGS.PRIVACIDAD.keywords,
  openGraph: {
    title: "Política de Privacidad | Red Futura",
    description:
      "Conoce cómo Red Futura recopila, utiliza y protege tu información personal. Tu privacidad es importante para nosotros.",
    url: "https://www.red-futura.com/privacidad",
    siteName: "Red Futura",
    locale: "es_AR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Política de Privacidad | Red Futura",
    description:
      "Conoce cómo Red Futura recopila, utiliza y protege tu información personal. Tu privacidad es importante para nosotros.",
  },
}
