// En services/form-service.ts
export async function submitFormToGoogleSheets(formData: {
  nombreApellido: string
  telefono: string
  email: string
  tenesLocal: string
  empresa?: string
  mensaje?: string // ← Agregar este campo a la interfaz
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
    mensaje: formData.mensaje || "", // ← Asegurar que siempre se envíe, aunque sea vacío
    horarioLlamado: formData.horarioLlamado,
    fechaEnvio, // ← Aquí se agrega la fecha automáticamente
  }

  console.log("Enviando datos a Google Sheets:", data)

  // URL del Google Apps Script - NUEVA URL ACTUALIZADA
  const scriptURL =
    "https://script.google.com/macros/s/AKfycbyjqyMcK7OeE2ZhDzya2E09omfkvqExALBkvpY4RY09UKYLRQdfXzVPXwiBOb7ISp9q/exec"

  // Enviar los datos a Google Sheets
  const response = await fetch(scriptURL, {
    method: "POST",
    mode: "no-cors", // Necesario para Google Apps Script
    body: JSON.stringify(data), // ← Los datos incluyen la fecha
    headers: {
      "Content-Type": "application/json",
    },
  })

  return response
}
