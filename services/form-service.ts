export async function submitFormToGoogleSheets(formData: {
  nombreApellido: string
  telefono: string
  email: string
  tenesLocal: string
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
    empresa: formData.empresa || "No especificada",
    localidad: formData.localidad || "No especificada",
    mensaje: formData.mensaje || "",
    horarioLlamado: formData.horarioLlamado || "No especificado",
    fechaEnvio,
  }

  console.log("Enviando datos al webhook:", data)

  // Webhook URLs - Primary and fallback
  const primaryWebhookURL = process.env.NEXT_PUBLIC_WEBHOOK_URL
  const fallbackWebhookURL = process.env.NEXT_PUBLIC_WEBHOOK_URL_FALLBACK

  // Función para enviar a webhook con detección de respuesta y fallback
  const sendToWebhook = async (): Promise<{ success: boolean; usedFallback: boolean }> => {
    const webhookPayload = {
      ...data,
      source: "red-futura-contact-form",
      timestamp: new Date().toISOString(),
      userAgent: typeof window !== "undefined" ? window.navigator.userAgent : "server",
      referrer: typeof window !== "undefined" ? window.location.href : "unknown",
    }

    // Intentar webhook principal primero
    if (primaryWebhookURL) {
      try {
        console.log("Enviando datos al webhook principal:", primaryWebhookURL)

        const response = await fetch(primaryWebhookURL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "User-Agent": "Red-Futura-Form/1.0",
          },
          body: JSON.stringify(webhookPayload),
        })

        // Detectar respuesta exitosa
        if (response.ok) {
          console.log("Webhook principal exitoso:", response.status)
          return { success: true, usedFallback: false }
        } else {
          console.warn(`Webhook principal falló con status ${response.status}: ${response.statusText}`)

          // Intentar leer el cuerpo de la respuesta para más detalles
          try {
            const errorText = await response.text()
            console.warn("Detalles del error del webhook principal:", errorText)
          } catch (e) {
            console.warn("No se pudo leer el cuerpo de la respuesta del webhook principal")
          }
        }
      } catch (error) {
        console.warn("Error de red en webhook principal:", error instanceof Error ? error.message : "Unknown error")
      }
    } else {
      console.warn("NEXT_PUBLIC_WEBHOOK_URL no está configurado")
    }

    // Si el webhook principal falló, intentar el fallback
    if (fallbackWebhookURL) {
      try {
        console.log("Intentando webhook de fallback:", fallbackWebhookURL)

        const fallbackPayload = {
          ...webhookPayload,
          fallbackReason: "primary_webhook_failed",
          primaryWebhookURL: primaryWebhookURL || "not_configured",
        }

        const response = await fetch(fallbackWebhookURL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "User-Agent": "Red-Futura-Form/1.0",
            "X-Fallback-Request": "true",
          },
          body: JSON.stringify(fallbackPayload),
        })

        if (response.ok) {
          console.log("Webhook de fallback exitoso:", response.status)
          return { success: true, usedFallback: true }
        } else {
          console.error(`Webhook de fallback también falló con status ${response.status}: ${response.statusText}`)

          // Intentar leer el cuerpo de la respuesta para más detalles
          try {
            const errorText = await response.text()
            console.error("Detalles del error del webhook de fallback:", errorText)
          } catch (e) {
            console.error("No se pudo leer el cuerpo de la respuesta del webhook de fallback")
          }
        }
      } catch (error) {
        console.error("Error de red en webhook de fallback:", error instanceof Error ? error.message : "Unknown error")
      }
    } else {
      console.warn("NEXT_PUBLIC_WEBHOOK_URL_FALLBACK no está configurado")
    }

    return { success: false, usedFallback: false }
  }

  // Intentar enviar al webhook con fallback automático
  let webhookResult = { success: false, usedFallback: false }
  let webhookError: Error | null = null

  try {
    webhookResult = await sendToWebhook()
    if (webhookResult.success) {
      console.log(`Webhook enviado exitosamente${webhookResult.usedFallback ? " (usando fallback)" : ""}`)
    }
  } catch (error) {
    webhookError = error instanceof Error ? error : new Error("Webhook failed")
    console.error("Error enviando al webhook:", webhookError.message)
  }

  // Determinar el resultado final
  if (webhookResult.success) {
    // Webhook fue exitoso
    console.log("Formulario enviado exitosamente via webhook")

    // Retornar una respuesta exitosa con información adicional
    return new Response(
      JSON.stringify({
        success: true,
        webhook: webhookResult.success,
        usedFallbackWebhook: webhookResult.usedFallback,
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      },
    )
  } else {
    // Webhook falló
    console.error("Webhook falló completamente")
    const combinedError = new Error(`Form submission failed: Webhook: ${webhookError?.message || "Unknown error"}`)
    throw combinedError
  }
}
