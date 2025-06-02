import type { Metadata } from "next"
import ClientPage from "./client-page"

export const metadata: Metadata = {
  title: "Productos - Red Futura",
  description: "Busca productos, compará precios y encontrá el mejor proveedor",
}

// Forzar renderizado estático para evitar errores de prerendering
export const dynamic = "force-static"

export default function ProductosPage() {
  return <ClientPage />
}
