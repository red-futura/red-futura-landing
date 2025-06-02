import type { Metadata } from "next"
import ClientPage from "./client-page"

export const metadata: Metadata = {
  title: "Red Futura - Red de Compras para Comercios",
  description:
    "Red Futura es una red de compras que une a más de 140 comercios de artículos para el hogar en Argentina",
}

// Forzar renderizado estático para evitar errores de prerendering
export const dynamic = "force-static"

export default function HomePage() {
  return <ClientPage />
}
