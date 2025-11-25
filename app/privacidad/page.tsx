import type { Metadata } from "next"
import ClientPage from "./client-page"

export const metadata: Metadata = {
  title: "Política de Privacidad - Red Futura",
  description: "Conoce cómo Red Futura recopila, utiliza y protege tu información personal.",
}

export const dynamic = "force-static"

export default function PrivacidadPage() {
  return <ClientPage />
}
