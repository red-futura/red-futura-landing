"use client"

import { useState, useCallback, useEffect } from "react"
import type React from "react"
import { Check, X } from "lucide-react"
import OptimizedImage from "@/components/shared/optimized-image"
import { trackFormStart, trackFormSubmitted, trackFormSuccess, trackFormError } from "@/services/events"
import { submitFormToWebhook } from "@/services/form-service"
import { useComerciosCount } from "@/hooks/use-comercios-count"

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

// Opciones para el tipo de inscripción
const inscripcionOptions = [
  { id: "responsable-inscripto", label: "Responsable Inscripto" },
  { id: "monotributista", label: "Monotributista" },
  { id: "otra-opcion", label: "Otra opción" },
]

// Opciones para el número de sucursales
const sucursalesOptions = [
  { id: "1", label: "1" },
  { id: "2", label: "2" },
  { id: "3-o-mas", label: "3 o más" },
]

// Opciones para la antigüedad
const antiguedadOptions = [
  { id: "0-1-año", label: "0 a 1 año" },
  { id: "1-3-años", label: "1 a 3 años" },
  { id: "3-6-años", label: "3 a 6 años" },
  { id: "6-10-años", label: "6 a 10 años" },
  { id: "mas-10-años", label: "Más de 10 años" },
]

export default function ContactForm({ onSuccess }: ContactFormProps) {
  const { count } = useComerciosCount()
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    localType: "",
    inscripcion: "",
    sucursales: "",
    antiguedad: "",
    localidad: "",
    mensaje: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [submitError, setSubmitError] = useState("")
  const [validationErrors, setValidationErrors] = useState<Record<string, boolean>>({})
  const [isMessageExpanded, setIsMessageExpanded] = useState(false)
  const [formStarted, setFormStarted] = useState(false)

  // Función para obtener la página actual
  const getCurrentPage = (): string => {
    if (typeof window === "undefined") return "unknown"

    const pathname = window.location.pathname
    if (pathname === "/" || pathname === "/home") return "home"
    if (pathname === "/integrantes") return "integrantes"
    if (pathname === "/productos") return "productos"
    if (pathname === "/proveedores") return "proveedores"
    return pathname.replace("/", "") || "unknown"
  }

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
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target

      // Trackear form started solo la primera vez que el usuario interactúa
      if (!formStarted && value.trim() !== "") {
        setFormStarted(true)
        const currentPage = getCurrentPage()
        trackFormStart("contact_form", currentPage)
      }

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
    [validationErrors, formStarted],
  )

  const validatePhone = (phone: string) => {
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

    const skipBusinessFields = formData.localType === "proveedor" || formData.localType === "quiero-arrancar"
    if (!skipBusinessFields) {
      if (!formData.inscripcion) errors.inscripcion = true
      if (!formData.sucursales) errors.sucursales = true
      if (!formData.antiguedad) errors.antiguedad = true
    }

    if (!formData.company.trim()) errors.company = true
    if (!formData.localidad.trim()) errors.localidad = true

    return errors
  }

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault()

      const currentPage = getCurrentPage()

      // Validar formulario
      const errors = validateForm()

      if (Object.keys(errors).length > 0) {
        setValidationErrors(errors)
        return
      }

      setIsSubmitting(true)
      setSubmitError("")
      setValidationErrors({})

      // Trackear form submitted
      trackFormSubmitted("contact_form", currentPage)

      try {
        // Preparar los datos para el servicio
        const dataToSubmit = {
          nombreApellido: formData.name,
          telefono: formData.phone,
          email: formData.email,
          tenesLocal: formData.localType,
          inscripcion: formData.inscripcion,
          sucursales: formData.sucursales,
          antiguedad: formData.antiguedad,
          empresa: formData.company,
          localidad: formData.localidad,
          mensaje: formData.mensaje,
        }

        console.log("[v0] Enviando formulario...")
        await submitFormToWebhook(dataToSubmit)

        console.log("[v0] Formulario enviado exitosamente")

        // Trackear éxito
        trackFormSuccess("contact_form", currentPage)
        setSubmitSuccess(true)

        // Resetear el formulario
        setFormData({
          name: "",
          company: "",
          phone: "",
          email: "",
          localType: "",
          inscripcion: "",
          sucursales: "",
          antiguedad: "",
          localidad: "",
          mensaje: "",
        })
        setFormStarted(false)

        // Si se proporciona una función onSuccess, la llamamos después de un breve retraso
        if (onSuccess) {
          setTimeout(() => {
            onSuccess()
          }, 2000)
        }
      } catch (error) {
        console.error("[v0] Error al enviar el formulario:", error)

        // Trackear error
        const errorMessage = error instanceof Error ? error.message : "Unknown error"
        trackFormError("contact_form", currentPage, errorMessage)

        setSubmitError(
          "Hubo un error al enviar el formulario. Por favor, envía un email a simon@red-futura.com o inténtalo de nuevo.",
        )
      } finally {
        setIsSubmitting(false)
      }
    },
    [formData, onSuccess],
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
        <div className="hidden md:flex bg-redfutura-blue text-white p-6 md:p-8 md:w-1/2 text-left flex-col justify-center">
          <h2 className="text-white text-xl md:text-2xl font-bold mb-3">Te queremos ayudar a crecer tu negocio</h2>

          <p className="text-white mb-8">Dejanos tus datos y nos comunicamos a la brevedad con vos</p>

          <div className="space-y-4 mb-8">
            <div className="flex items-center">
              <div className="bg-white/20 rounded-full p-1 mr-3">
                <Check className="h-4 w-4 text-white" />
              </div>
              <p className="text-white">Juntá fuerzas con más de {count} comercios</p>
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

          <div className="flex items-center mt-6">
            <div className="relative h-14 w-14 rounded-full overflow-hidden mr-4 border-2 border-white">
              <OptimizedImage
                src="/jorge-founder.jpeg"
                alt="Jorge Pocztaruk, Fundador de Red Futura"
                fill
                className="object-cover"
                containerClassName="h-full w-full"
                priority={true}
                sizes="56px"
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
        <div className="bg-redfutura-blue md:bg-white p-4 sm:p-6 md:p-6 lg:p-8 w-full md:w-1/2 flex flex-col h-screen md:h-auto">
          {/* Texto informativo solo visible en móviles */}
          <div className="block md:hidden mb-3 text-center flex-shrink-0">
            <p className="text-white md:text-gray-600 text-sm font-bold px-6">
              Dejanos tus datos y a la brevedad nos comunicamos con vos
            </p>
          </div>

          <div className="flex-1 overflow-y-auto md:overflow-visible pb-20 md:pb-0">
            <form onSubmit={handleSubmit} className="space-y-1.5 sm:space-y-2">
              {/* Nombre y Apellido */}
              <div className="group">
                <label htmlFor="name" className="block text-xs font-medium text-white md:text-gray-700 mb-0.5">
                  Nombre y Apellido
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Pedro Argento"
                  className={`w-full px-3 py-2 rounded-md border transition-all text-xs h-9 ${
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
                <label htmlFor="phone" className="block text-xs font-medium text-white md:text-gray-700 mb-0.5">
                  Teléfono
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="Ej: +54 9 11 1234-5678"
                  className={`w-full px-3 py-2 rounded-md border transition-all text-xs h-9 ${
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
                <label htmlFor="email" className="block text-xs font-medium text-white md:text-gray-700 mb-0.5">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="tu@email.com"
                  className={`w-full px-3 py-2 rounded-md border transition-all text-xs h-9 ${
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
                <label htmlFor="localType" className="block text-xs font-medium text-white md:text-gray-700 mb-0.5">
                  ¿Tenés local?
                </label>
                <select
                  id="localType"
                  name="localType"
                  className={`w-full px-3 py-2 rounded-md border transition-all bg-white text-xs h-9 ${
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

              {/* Inscripción */}
              <div className="group">
                <label
                  htmlFor="inscripcion"
                  className="block text-[11px] font-medium text-white md:text-gray-700 mb-0.5"
                >
                  ¿Cómo estás inscripto?
                </label>
                <select
                  id="inscripcion"
                  name="inscripcion"
                  disabled={formData.localType === "proveedor" || formData.localType === "quiero-arrancar"}
                  className={`w-full px-3 py-2 rounded-md border transition-all bg-white text-[12px] h-9 ${
                    formData.localType === "proveedor" || formData.localType === "quiero-arrancar"
                      ? "opacity-50 cursor-not-allowed"
                      : ""
                  } ${
                    validationErrors.inscripcion
                      ? "border-red-500 focus:ring-red-500 focus:border-red-500"
                      : "border-gray-300 focus:ring-redfutura-blue focus:border-transparent"
                  } focus:outline-none focus:ring-2`}
                  value={formData.inscripcion}
                  onChange={handleChange}
                >
                  <option value="" disabled>
                    Selecciona una opción
                  </option>
                  {inscripcionOptions.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sucursales */}
              <div className="group">
                <label
                  htmlFor="sucursales"
                  className="block text-[11px] font-medium text-white md:text-gray-700 mb-0.5"
                >
                  ¿Cuántas sucursales tenés?
                </label>
                <select
                  id="sucursales"
                  name="sucursales"
                  disabled={formData.localType === "proveedor" || formData.localType === "quiero-arrancar"}
                  className={`w-full px-3 py-2 rounded-md border transition-all bg-white text-[12px] h-9 ${
                    formData.localType === "proveedor" || formData.localType === "quiero-arrancar"
                      ? "opacity-50 cursor-not-allowed"
                      : ""
                  } ${
                    validationErrors.sucursales
                      ? "border-red-500 focus:ring-red-500 focus:border-red-500"
                      : "border-gray-300 focus:ring-redfutura-blue focus:border-transparent"
                  } focus:outline-none focus:ring-2`}
                  value={formData.sucursales}
                  onChange={handleChange}
                >
                  <option value="" disabled>
                    Selecciona una opción
                  </option>
                  {sucursalesOptions.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Antigüedad */}
              <div className="group">
                <label
                  htmlFor="antiguedad"
                  className="block text-[11px] font-medium text-white md:text-gray-700 mb-0.5"
                >
                  ¿Cuál es tu antigüedad en el rubro?
                </label>
                <select
                  id="antiguedad"
                  name="antiguedad"
                  disabled={formData.localType === "proveedor" || formData.localType === "quiero-arrancar"}
                  className={`w-full px-3 py-2 rounded-md border transition-all bg-white text-[12px] h-9 ${
                    formData.localType === "proveedor" || formData.localType === "quiero-arrancar"
                      ? "opacity-50 cursor-not-allowed"
                      : ""
                  } ${
                    validationErrors.antiguedad
                      ? "border-red-500 focus:ring-red-500 focus:border-red-500"
                      : "border-gray-300 focus:ring-redfutura-blue focus:border-transparent"
                  } focus:outline-none focus:ring-2`}
                  value={formData.antiguedad}
                  onChange={handleChange}
                >
                  <option value="" disabled>
                    Selecciona una opción
                  </option>
                  {antiguedadOptions.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Empresa */}
              <div className="group">
                <label htmlFor="company" className="block text-xs font-medium text-white md:text-gray-700 mb-0.5">
                  ¿Cómo se llama tu negocio?
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  placeholder="JPH Electro Hogar"
                  className={`w-full px-3 py-2 rounded-md border transition-all text-xs h-9 ${
                    validationErrors.company
                      ? "border-red-500 focus:ring-red-500 focus:border-red-500"
                      : "border-gray-300 focus:ring-redfutura-blue focus:border-transparent"
                  } focus:outline-none focus:ring-2`}
                  value={formData.company}
                  onChange={handleChange}
                />
              </div>

              {/* Localidad */}
              <div className="group">
                <label htmlFor="localidad" className="block text-xs font-medium text-white md:text-gray-700 mb-0.5">
                  Localidad
                </label>
                <input
                  type="text"
                  id="localidad"
                  name="localidad"
                  placeholder="Ej: Buenos Aires"
                  className={`w-full px-3 py-2 rounded-md border transition-all text-xs h-9 ${
                    validationErrors.localidad
                      ? "border-red-500 focus:ring-red-500 focus:border-red-500"
                      : "border-gray-300 focus:ring-redfutura-blue focus:border-transparent"
                  } focus:outline-none focus:ring-2`}
                  value={formData.localidad}
                  onChange={handleChange}
                />
              </div>

              {/* Mensaje Opcional */}
              <div className="group">
                <button
                  type="button"
                  onClick={() => setIsMessageExpanded(!isMessageExpanded)}
                  className="w-full text-left block text-xs font-medium text-white md:text-gray-700 mb-0.5 hover:text-gray-300 md:hover:text-gray-900 transition-colors"
                >
                  {isMessageExpanded ? "▼ Mensaje (opcional)" : "▶ Agregar mensaje (opcional)"}
                </button>
                {isMessageExpanded && (
                  <textarea
                    id="mensaje"
                    name="mensaje"
                    placeholder="Contanos más detalles sobre tu consulta..."
                    rows={2}
                    className="w-full px-3 py-2 rounded-md border border-gray-300 focus:ring-redfutura-blue focus:border-transparent focus:outline-none focus:ring-2 transition-all text-xs resize-none"
                    value={formData.mensaje}
                    onChange={handleChange}
                  />
                )}
              </div>

              {submitError && (
                <div className="bg-red-50 border border-red-200 rounded-md p-2">
                  <p className="text-red-700 text-xs">{submitError}</p>
                </div>
              )}
            </form>
          </div>

          <div className="fixed md:relative bottom-0 left-0 right-0 bg-redfutura-blue md:bg-transparent p-4 md:p-0 md:pt-2 border-t md:border-0 border-white/20">
            <button
              type="submit"
              onClick={(e) => {
                e.preventDefault()
                const form = e.currentTarget.closest("div").previousElementSibling?.querySelector("form")
                if (form) {
                  form.requestSubmit()
                }
              }}
              className="w-full bg-redfutura-red hover:bg-redfutura-red-dark text-white font-medium py-2 px-6 rounded-md shadow-sm hover:shadow-lg transition-all duration-150 disabled:opacity-70 text-sm"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center">
                  <svg
                    className="animate-spin -ml-1 mr-2 h-3 w-3 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  <span className="text-xs">Enviando...</span>
                </div>
              ) : (
                <span className="text-sm">Enviar</span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Modal de éxito */}
      {submitSuccess && renderSuccessMessage()}
    </div>
  )

  return renderForm()
}
