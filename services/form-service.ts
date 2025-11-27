export async function submitFormToWebhook(formData: {
  nombreApellido: string
  telefono: string
  email: string
  tenesLocal: string
  inscripcion?: string
  sucursales?: string
  antiguedad?: string
  empresa?: string
  localidad?: string
  mensaje?: string
  horarioLlamado?: string
}) {
  // Obtener la fecha y hora actual en zona horaria de Argentina
  const fechaEnvio = new Date().toLocaleString("es-AR", {
    timeZone: "America/Argentina/Buenos_Aires",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  })

  // Preparar los datos para el webhook
  const data = {
    nombreApellido: formData.nombreApellido,
    telefono: formData.telefono,
    email: formData.email,
    tenesLocal: formData.tenesLocal,
    inscripcion: formData.inscripcion || "No especificada",
    sucursales: formData.sucursales || "No especificada",
    antiguedad: formData.antiguedad || "No especificada",
    empresa: formData.empresa || "No especificada",
    localidad: formData.localidad || "No especificada",
    mensaje: formData.mensaje || "",
    horarioLlamado: formData.horarioLlamado || "No especificado",
    fechaEnvio,
  }

  console.log("[v0] Preparando envío al webhook...")
  console.log("[v0] Datos del formulario:", data)

  const primaryWebhookURL = process.env.NEXT_PUBLIC_WEBHOOK_URL
  const fallbackWebhookURL = process.env.NEXT_PUBLIC_WEBHOOK_URL_FALLBACK

  console.log("[v0] Webhook principal:", primaryWebhookURL || "NO CONFIGURADO")
  console.log("[v0] Webhook fallback:", fallbackWebhookURL || "NO CONFIGURADO")

  const sendToWebhook = async (url: string, isFallback = false): Promise<boolean> => {
    const webhookPayload = {
      ...data,
      source: "red-futura-contact-form",
      timestamp: new Date().toISOString(),
      userAgent: typeof window !== "undefined" ? window.navigator.userAgent : "server",
      referrer: typeof window !== "undefined" ? window.location.href : "unknown",
    }

    if (isFallback) {
      webhookPayload.fallbackReason = "primary_webhook_failed"
      webhookPayload.primaryWebhookURL = primaryWebhookURL || "not_configured"
    }

    console.log(`[v0] Enviando a ${isFallback ? "webhook fallback" : "webhook principal"}:`, url)
    console.log("[v0] Payload:", webhookPayload)

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        mode: "cors",
        body: JSON.stringify(webhookPayload),
      })

      console.log(`[v0] Respuesta recibida - Status: ${response.status}`)
      console.log(`[v0] Respuesta headers:`, Object.fromEntries(response.headers.entries()))

      if (response.ok) {
        const responseText = await response.text()
        console.log("[v0] Respuesta exitosa del webhook:", responseText)
        return true
      } else {
        const errorText = await response.text()
        console.error(`[v0] Webhook falló (${response.status}):`, errorText)
        return false
      }
    } catch (error) {
      console.error(`[v0] Error de red al conectar con webhook:`, error)
      if (error instanceof TypeError && error.message === "Failed to fetch") {
        console.error("[v0] Posibles causas:")
        console.error("  1. URL del webhook incorrecta")
        console.error("  2. Webhook no está activo/escuchando")
        console.error("  3. Problema de CORS desde el servidor n8n")
        console.error("  4. Firewall o red bloqueando la conexión")
      }
      return false
    }
  }

  let success = false

  if (primaryWebhookURL) {
    success = await sendToWebhook(primaryWebhookURL, false)
  } else {
    console.error("[v0] NEXT_PUBLIC_WEBHOOK_URL no está configurado")
  }

  if (!success && fallbackWebhookURL) {
    console.log("[v0] Intentando webhook de fallback...")
    success = await sendToWebhook(fallbackWebhookURL, true)
  }

  if (success) {
    console.log("[v0] ✅ Formulario enviado exitosamente")
    return new Response(
      JSON.stringify({
        success: true,
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      },
    )
  } else {
    console.error("[v0] ❌ Todos los webhooks fallaron")
    throw new Error("No se pudo enviar el formulario. Verifica que el webhook esté configurado y activo.")
  }
}

export const submitFormToGoogleSheets = submitFormToWebhook
