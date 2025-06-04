"use client"

import { useState, useCallback, useEffect } from "react"
import type React from "react"
import { Check, X } from "lucide-react"
import OptimizedImage from "@/components/shared/optimized-image"
import { useAnalytics } from "@/hooks/use-analytics"

interface ContactFormProps {
  onSuccess?: () => void
}

// Opciones para el tipo de local
const localOptions = [
  { id: "tienda-fisica", label: "Tengo tienda física" },
  { id: "tienda-virtual", label: "Tengo tienda virtual" },
  { id: "quiero-arrancar", label: "No tengo, quiero arrancar!" },
  { id: "proveedor", label: "Soy proveedor" },
  { id: "otro", label: "Contacto por otro tema" },
]

// Opciones para el horario de contacto
const timeOptions = [
  { value: "10:00", label: "10:00 AM" },
  { value: "11:00", label: "11:00 AM" },
  { value: "12:00", label: "12:00 PM" },
  { value: "13:00", label: "1:00 PM" },
  { value: "14:00", label: "2:00 PM" },
  { value: "15:00", label: "3:00 PM" },
  { value: "16:00", label: "4:00 PM" },
  { value: "17:00", label: "5:00 PM" },
]

// URL del Google Apps Script
const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbx-IAR8co79BMf3g95ina_SKoyclau9tW1sSPSza8DOaijtnZlALseZCrRCTqtT7vbX/exec"

// Obtener la fecha actual en formato YYYY-MM-DD para el atributo min del input de fecha
const today = new Date().toISOString().split("T")[0]

// Calcular la fecha máxima (7 días desde hoy)
const maxDate = new Date()
maxDate.setDate(maxDate.getDate() + 7)
const maxDateStr = maxDate.toISOString().split("T")[0]

// Declare gtag as a global variable
declare global {
  interface Window {
    gtag?: (...args: any[]) => void
  }
}

export default function ContactForm({ onSuccess }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    localType: "",
    businessName: "",
    callDate: "",
    callTime: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [submitError, setSubmitError] = useState("")
  const [validationErrors, setValidationErrors] = useState<Record<string, boolean>>({})

  const { trackFormSubmit } = useAnalytics()

  // Auto-cerrar el mensaje de éxito después de 5 segundos
  useEffect(() => {
    if (submitSuccess) {
      const timer = setTimeout(() => {
        setSubmitSuccess(false)
      }, 5000)
      return () => clearTimeout(timer)
    }
  }, [submitSuccess])

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value } = e.target
      setFormData((prev) => ({ ...prev, [name]: value }))

      // Limpiar el error de validación cuando el usuario empiece a escribir
      if (validationErrors[name]) {
        setValidationErrors((prev) => ({ ...prev, [name]: false }))
      }

      // Validación en tiempo real para email
      if (name === "email" && value.trim() !== "") {
        if (!validateEmail(value)) {
          setValidationErrors((prev) => ({ ...prev, email: true }))
        } else {
          setValidationErrors((prev) => ({ ...prev, email: false }))
        }
      }

      // Validación en tiempo real para teléfono
      if (name === "phone" && value.trim() !== "") {
        if (!validatePhone(value)) {
          setValidationErrors((prev) => ({ ...prev, phone: true }))
        } else {
          setValidationErrors((prev) => ({ ...prev, phone: false }))
        }
      }
    },
    [validationErrors],
  )

  const validatePhone = (phone: string) => {
    // Permitir solo números, +, espacios, guiones y paréntesis
    const phoneRegex = /^[\d\s\-+()]+$/
    return phoneRegex.test(phone) && phone.length >= 8
  }

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const validateForm = () => {
    const errors: Record<string, boolean> = {}

    if (!formData.name.trim()) errors.name = true
    if (!formData.phone.trim() || !validatePhone(formData.phone)) errors.phone = true
    if (!formData.email.trim() || !validateEmail(formData.email)) errors.email = true
    if (!formData.localType) errors.localType = true
    if (!formData.callDate) errors.callDate = true

    return errors
  }

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault()

      // Validar formulario
      const errors = validateForm()

      if (Object.keys(errors).length > 0) {
        setValidationErrors(errors)
        return
      }

      setIsSubmitting(true)
      setSubmitError("")
      setValidationErrors({})

      try {
        // Preparar los datos para enviar al Google Script
        const formattedDate = formData.callDate ? new Date(formData.callDate).toLocaleDateString("es-AR") : ""
        const callDateTime = formData.callTime ? `${formattedDate} ${formData.callTime}` : formattedDate

        // Fecha y hora actual para el registro (timestamp)
        const now = new Date()
        const fechaEnvio = now.toISOString() // Formato ISO para timestamp completo

        const dataToSend = {
          nombreApellido: formData.name,
          telefono: formData.phone,
          email: formData.email,
          tenesLocal: formData.localType,
          empresa: formData.company || "No especificada",
          horarioLlamado: callDateTime,
          fechaEnvio: fechaEnvio,
        }

        console.log("Enviando datos:", dataToSend)

        // Crear FormData para enviar al Google Script
        const formDataToSend = new FormData()
        formDataToSend.append("payload", JSON.stringify(dataToSend))

        // Enviar datos al Google Script usando no-cors mode
        await fetch(GOOGLE_SCRIPT_URL, {
          method: "POST",
          mode: "no-cors", // Necesario para Google Apps Script
          body: formDataToSend,
        })

        // Con no-cors no podemos leer la respuesta, pero asumimos éxito si no hay error
        console.log("Formulario enviado exitosamente")

        // Tracking de Google Analytics - Éxito
        if (typeof window !== "undefined" && typeof window.gtag === "function") {
          window.gtag("event", "form_submitted_successful", {
            event_category: "form",
            event_label: "contact_form_main",
          })
        }

        trackFormSubmit("contact_form_main")
        setSubmitSuccess(true)

        // Resetear el formulario
        setFormData({
          name: "",
          company: "",
          phone: "",
          email: "",
          localType: "",
          businessName: "",
          callDate: "",
          callTime: "",
        })

        // Si se proporciona una función onSuccess, la llamamos después de un breve retraso
        if (onSuccess) {
          setTimeout(() => {
            onSuccess()
          }, 2000)
        }
      } catch (error) {
        console.error("Error al enviar el formulario:", error)

        // Tracking de Google Analytics - Error
        if (typeof window !== "undefined" && typeof window.gtag === "function") {
          window.gtag("event", "form_submitted_error", {
            event_category: "form",
            event_label: "contact_form_main",
            value: error instanceof Error ? error.message : "Unknown error",
          })
        }

        setSubmitError(
          "Hubo un error al enviar el formulario. Por favor, envía un email a simon@red-futura.com o inténtalo de nuevo.",
        )
      }
    },
    [formData, onSuccess, trackFormSubmit],
  )

  const closeSuccessMessage = () => {
    setSubmitSuccess(false)
  }

  // Renderizar el mensaje de éxito
  const renderSuccessMessage = () => (
    <div className="shadow-lg rounded-xl overflow-hidden relative">
      <button
        onClick={closeSuccessMessage}
        className="absolute top-4 right-4 bg-white/90 hover:bg-white text-gray-500 hover:text-green-600 p-1.5 rounded-full focus:outline-none transition-colors shadow-sm hover:shadow-md z-10"
        aria-label="Cerrar"
      >
        <X className="h-5 w-5" />
      </button>

      <div className="bg-green-50 border border-green-200 p-8 text-center h-64 flex flex-col justify-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4 mx-auto">
          <svg className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-green-800 font-semibold text-xl mb-2">¡Mensaje enviado con éxito!</h3>
        <p className="text-green-700">Gracias por contactarnos. Nos pondremos en contacto contigo pronto.</p>
      </div>
    </div>
  )

  // Renderizar el formulario
  const renderForm = () => (
    <div className="shadow-lg rounded-xl overflow-hidden">
      <div className="flex flex-col md:flex-row">
        {/* Lado izquierdo - Información (hidden on mobile) */}
        <div className="hidden md:flex bg-redfutura-blue text-white p-8 md:p-10 md:w-1/2 text-left flex-col justify-center">
          <h2 className="text-white text-xl md:text-2xl font-bold mb-4">Te queremos ayudar a crecer tu negocio</h2>

          <p className="text-white mb-12">Dejanos tus datos y nos comunicamos a la brevedad con vos</p>

          <div className="space-y-6 mb-12">
            <div className="flex items-center">
              <div className="bg-white/20 rounded-full p-1 mr-3">
                <Check className="h-4 w-4 text-white" />
              </div>
              <p className="text-white">Juntá fuerzas con +140 comercios</p>
            </div>

            <div className="flex items-center">
              <div className="bg-white/20 rounded-full p-1 mr-3">
                <Check className="h-4 w-4 text-white" />
              </div>
              <p className="text-white">Mejorá tus márgenes</p>
            </div>

            <div className="flex items-center">
              <div className="bg-white/20 rounded-full p-1 mr-3">
                <Check className="h-4 w-4 text-white" />
              </div>
              <p className="text-white">Comprá directo</p>
            </div>
          </div>

          <div className="flex items-center mt-12">
            <div className="relative h-16 w-16 rounded-full overflow-hidden mr-4 border-2 border-white">
              <OptimizedImage
                src="/contemplative-artist.png"
                alt="Jorge Pocztaruk"
                fill
                className="object-cover"
                containerClassName="h-full w-full"
                priority={true}
                sizes="64px"
                quality={85}
              />
            </div>
            <div className="text-left">
              <p className="font-medium text-white">Jorge Pocztaruk</p>
              <p className="text-sm text-white">Fundador, Red Futura</p>
            </div>
          </div>
        </div>

        {/* Lado derecho - Formulario */}
        <div className="bg-white p-5 sm:p-6 md:p-8 lg:p-10 w-full md:w-1/2">
          {/* Texto informativo solo visible en móviles */}
          <div className="block md:hidden mb-3 text-center">
            <p className="text-gray-600 text-sm font-bold px-6">
              Dejanos tus datos y a la brevedad nos comunicamos con vos
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4 md:space-y-4">
            {/* Nombre y Apellido */}
            <div className="group">
              <label htmlFor="name" className="block text-xs sm:text-sm font-medium text-gray-700 mb-0.5 sm:mb-1">
                Nombre y Apellido
              </label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Pedro Argento"
                className={`w-full px-3 py-2 sm:px-4 sm:py-2.5 rounded-md border transition-all text-xs sm:text-sm ${
                  validationErrors.name
                    ? "border-red-500 focus:ring-red-500 focus:border-red-500"
                    : "border-gray-300 focus:ring-redfutura-blue focus:border-transparent"
                } focus:outline-none focus:ring-2`}
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            {/* Teléfono */}
            <div className="group">
              <label htmlFor="phone" className="block text-xs sm:text-sm font-medium text-gray-700 mb-0.5 sm:mb-1">
                Teléfono
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="Ej: +54 9 11 1234-5678"
                className={`w-full px-3 py-2 sm:px-4 sm:py-2.5 rounded-md border transition-all text-xs sm:text-sm ${
                  validationErrors.phone
                    ? "border-red-500 focus:ring-red-500 focus:border-red-500"
                    : "border-gray-300 focus:ring-redfutura-blue focus:border-transparent"
                } focus:outline-none focus:ring-2`}
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            {/* Email */}
            <div className="group">
              <label htmlFor="email" className="block text-xs sm:text-sm font-medium text-gray-700 mb-0.5 sm:mb-1">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="tu@email.com"
                className={`w-full px-3 py-2 sm:px-4 sm:py-2.5 rounded-md border transition-all text-xs sm:text-sm ${
                  validationErrors.email
                    ? "border-red-500 focus:ring-red-500 focus:border-red-500"
                    : "border-gray-300 focus:ring-redfutura-blue focus:border-transparent"
                } focus:outline-none focus:ring-2`}
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            {/* Tipo de Local */}
            <div className="group">
              <label htmlFor="localType" className="block text-xs sm:text-sm font-medium text-gray-700 mb-0.5 sm:mb-1">
                ¿Tenés local?
              </label>
              <select
                id="localType"
                name="localType"
                className={`w-full px-3 py-2 sm:px-4 sm:py-2.5 rounded-md border transition-all bg-white h-[38px] sm:h-[45px] text-xs sm:text-sm ${
                  validationErrors.localType
                    ? "border-red-500 focus:ring-red-500 focus:border-red-500"
                    : "border-gray-300 focus:ring-redfutura-blue focus:border-transparent"
                } focus:outline-none focus:ring-2`}
                value={formData.localType}
                onChange={handleChange}
              >
                <option value="" disabled>
                  Selecciona una opción
                </option>
                {localOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Empresa - MOVIDO DESPUÉS DE TIPO DE LOCAL Y RENOMBRADO */}
            <div className="group">
              <label htmlFor="company" className="block text-xs sm:text-sm font-medium text-gray-700 mb-0.5 sm:mb-1">
                ¿Cómo se llama tu negocio?
              </label>
              <input
                type="text"
                id="company"
                name="company"
                placeholder="JPH Electro Hogar"
                className="w-full px-3 py-2 sm:px-4 sm:py-2.5 rounded-md border border-gray-300 focus:ring-redfutura-blue focus:border-transparent focus:outline-none focus:ring-2 transition-all text-xs sm:text-sm"
                value={formData.company}
                onChange={handleChange}
              />
            </div>

            {/* Fecha y Hora para llamado - TEXTO CAMBIADO */}
            <div className="group">
              <label htmlFor="callDate" className="block text-xs sm:text-sm font-medium text-gray-700 mb-0.5 sm:mb-1">
                ¿Cuándo te queda mejor para un llamado?
              </label>
              <div className="grid grid-cols-2 gap-2 sm:gap-3 md:gap-4">
                <div className="min-w-0">
                  <input
                    type="date"
                    id="callDate"
                    name="callDate"
                    placeholder="Fecha"
                    className={`w-full px-2 py-2 sm:px-3 sm:py-2.5 rounded-md border transition-all h-[38px] sm:h-[45px] bg-white text-xs sm:text-sm ${
                      validationErrors.callDate
                        ? "border-red-500 focus:ring-red-500 focus:border-red-500"
                        : "border-gray-300 focus:ring-redfutura-blue focus:border-transparent"
                    } focus:outline-none focus:ring-2`}
                    value={formData.callDate}
                    onChange={handleChange}
                    min={today}
                    max={maxDateStr}
                  />
                </div>
                <div className="min-w-0">
                  <select
                    id="callTime"
                    name="callTime"
                    className="w-full px-2 py-2 sm:px-3 sm:py-2.5 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-redfutura-blue focus:border-transparent transition-all bg-white h-[38px] sm:h-[45px] text-xs sm:text-sm"
                    value={formData.callTime}
                    onChange={handleChange}
                  >
                    <option value="" disabled>
                      Hora
                    </option>
                    {timeOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {submitError && (
              <div className="bg-red-50 border border-red-200 rounded-md p-2 sm:p-4">
                <p className="text-red-700 text-xs sm:text-sm">{submitError}</p>
              </div>
            )}

            <div className="pt-2 sm:pt-4">
              <button
                type="submit"
                className="w-full bg-redfutura-red hover:bg-redfutura-red-dark text-white font-medium py-2 sm:py-3 px-6 sm:px-8 rounded-md shadow-sm hover:shadow-lg transition-all duration-150 disabled:opacity-70 text-sm"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center">
                    <svg
                      className="animate-spin -ml-1 mr-2 h-3 w-3 sm:h-4 sm:w-4 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Enviando...
                  </div>
                ) : (
                  "Enviar"
                )}
              </button>
            </div>

            {/* TEXTO CAMBIADO */}
            <p className="text-[9px] sm:text-[10px] text-gray-500 text-center mt-1 sm:mt-4 px-2">
              Al hacer click acepto recibir comunicaciones
            </p>
          </form>
        </div>
      </div>
    </div>
  )

  return submitSuccess ? renderSuccessMessage() : renderForm()
}
