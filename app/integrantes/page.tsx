import type { Metadata } from "next"
import ClientPage from "./client-page"

export const metadata: Metadata = {
  title: "Integrantes - Red Futura",
  description: "Encuentra los comercios integrantes de Red Futura cerca de ti",
}

// Forzar renderizado estático para evitar errores de prerendering
export const dynamic = "force-static"

export default function IntegrantesPage() {
  return <ClientPage />
}
