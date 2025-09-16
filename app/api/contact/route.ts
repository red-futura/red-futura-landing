import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // URLs de webhook desde variables de entorno (ahora privadas)
    const webhookUrl = process.env.WEBHOOK_URL
    const webhookUrlFallback = process.env.WEBHOOK_URL_FALLBACK

    if (!webhookUrl) {
      throw new Error("WEBHOOK_URL no está configurada")
    }

    // Intentar enviar a la URL principal
    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const result = await response.json()
      return NextResponse.json({ success: true, data: result })
    } catch (error) {
      console.error("Error con webhook principal:", error)

      // Si falla, intentar con el fallback
      if (webhookUrlFallback) {
        try {
          const fallbackResponse = await fetch(webhookUrlFallback, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(body),
          })

          if (!fallbackResponse.ok) {
            throw new Error(`HTTP error! status: ${fallbackResponse.status}`)
          }

          const fallbackResult = await fallbackResponse.json()
          return NextResponse.json({ success: true, data: fallbackResult })
        } catch (fallbackError) {
          console.error("Error con webhook fallback:", fallbackError)
          throw fallbackError
        }
      } else {
        throw error
      }
    }
  } catch (error) {
    console.error("Error en API route:", error)
    return NextResponse.json({ success: false, error: "Error interno del servidor" }, { status: 500 })
  }
}
