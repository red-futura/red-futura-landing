interface FormData {
  nombreApellido: string
  telefono: string
  email: string
  tenesLocal: string
  empresa?: string
  localidad?: string
  mensaje?: string
}

export async function submitFormToGoogleSheets(data: FormData): Promise<void> {
  try {
    // Enviar a nuestro API route interno (que maneja las URLs privadas)
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.error || `HTTP error! status: ${response.status}`)
    }

    const result = await response.json()

    if (!result.success) {
      throw new Error(result.error || "Error desconocido al enviar formulario")
    }

    console.log("Formulario enviado exitosamente:", result.data)
  } catch (error) {
    console.error("Error al enviar formulario:", error)
    throw error
  }
}
