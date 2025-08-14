// En services/form-service.ts
export async function submitFormToGoogleSheets(formData: {
  nombreApellido: string
  telefono: string
  email: string
  tenesLocal: string
  empresa?: string
  mensaje?: string
  horarioLlamado: string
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

  // Preparar los datos para Google Sheets
  const data = {
    nombreApellido: formData.nombreApellido,
    telefono: formData.telefono,
    email: formData.email,
    tenesLocal: formData.tenesLocal,
    empresa: formData.empresa || "No especificada",
    mensaje: formData.mensaje || "",
    horarioLlamado: formData.horarioLlamado,
    fechaEnvio,
  }

  console.log("Enviando datos a Google Sheets:", data)

  // URL del Google Apps Script
  const scriptURL =
    "https://script.google.com/macros/s/AKfycbyjqyMcK7OeE2ZhDzya2E09omfkvqExALBkvpY4RY09UKYLRQdfXzVPXwiBOb7ISp9q/exec"

  // Webhook URLs - Primary and fallback
  const primaryWebhookURL = process.env.NEXT_PUBLIC_WEBHOOK_URL
  const fallbackWebhookURL = process.env.NEXT_PUBLIC_WEBHOOK_URL_FALLBACK

  // Función para hacer un intento de envío a Google Sheets
  const attemptSubmitToGoogleSheets = async (attemptNumber: number): Promise<Response> => {
    console.log(`Intento ${attemptNumber} de envío a Google Sheets`)

    const response = await fetch(scriptURL, {
      method: "POST",
      mode: "no-cors",
      body: JSON.stringify(data),
      headers: {
        "Content-Type": "application/json",
      },
    })

    return response
  }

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

  // Intentar Google Sheets hasta 3 veces con delay entre intentos
  const maxRetries = 3
  let googleSheetsError: Error | null = null
  let googleSheetsSuccess = false

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      await attemptSubmitToGoogleSheets(attempt)
      console.log(`Google Sheets - Intento ${attempt} exitoso`)
      googleSheetsSuccess = true
      break
    } catch (error) {
      googleSheetsError = error instanceof Error ? error : new Error("Unknown error")
      console.warn(`Google Sheets - Intento ${attempt} falló:`, googleSheetsError.message)

      // Si no es el último intento, esperar antes del siguiente
      if (attempt < maxRetries) {
        const delay = Math.pow(2, attempt - 1) * 1000 // Exponential backoff: 1s, 2s, 4s
        console.log(`Esperando ${delay}ms antes del siguiente intento...`)
        await new Promise((resolve) => setTimeout(resolve, delay))
      }
    }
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
  if (googleSheetsSuccess || webhookResult.success) {
    // Si al menos uno fue exitoso, consideramos éxito
    if (!googleSheetsSuccess) {
      console.warn("Google Sheets falló pero webhook fue exitoso")
    }
    if (!webhookResult.success) {
      console.warn("Webhook falló pero Google Sheets fue exitoso")
    }

    // Retornar una respuesta exitosa con información adicional
    return new Response(
      JSON.stringify({
        success: true,
        googleSheets: googleSheetsSuccess,
        webhook: webhookResult.success,
        usedFallbackWebhook: webhookResult.usedFallback,
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      },
    )
  } else {
    // Ambos fallaron
    console.error("Tanto Google Sheets como webhook fallaron")
    const combinedError = new Error(
      `Form submission failed: Google Sheets: ${googleSheetsError?.message || "Unknown"}, Webhook: ${webhookError?.message || "Unknown"}`,
    )
    throw combinedError
  }
}
