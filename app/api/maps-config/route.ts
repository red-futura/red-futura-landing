import { NextResponse } from "next/server"

export async function GET() {
  try {
    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY

    if (!apiKey) {
      console.error("NEXT_PUBLIC_GOOGLE_MAPS_API_KEY no está configurada")
      return NextResponse.json({ error: "API key no disponible" }, { status: 500 })
    }

    return NextResponse.json({ apiKey })
  } catch (error) {
    console.error("Error obteniendo configuración de Maps:", error)
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 })
  }
}
