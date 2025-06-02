import type { Metadata } from "next"
import ClientPage from "./client-page"

export const metadata: Metadata = {
  title: "Proveedores - Red Futura",
  description: "Conoce a nuestros proveedores y las marcas que ofrecemos",
}

// Forzar renderizado estático para evitar errores de prerendering
export const dynamic = "force-static"

export default function ProveedoresPage() {
  return <ClientPage />
}
