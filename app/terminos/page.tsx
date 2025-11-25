import type { Metadata } from "next"
import ClientPage from "./client-page"

export const metadata: Metadata = {
  title: "Términos y Condiciones - Red Futura",
  description: "Lee los términos y condiciones de uso del sitio web de Red Futura.",
}

export const dynamic = "force-static"

export default function TerminosPage() {
  return <ClientPage />
}
