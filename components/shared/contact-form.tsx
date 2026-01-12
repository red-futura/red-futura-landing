"use client"

import { useState, useCallback, useEffect } from "react"
import type React from "react"
import { Check, ChevronRight, ChevronLeft } from "lucide-react"
import OptimizedImage from "@/components/shared/optimized-image"
import { trackFormSubmitted, trackFormSuccess, trackFormError, trackFormStart } from "@/services/events"
import { submitFormToWebhook } from "@/services/form-service"
import { useComerciosCount } from "@/hooks/use-comercios-count"

interface ContactFormProps {
  onSuccess?: () => void
}

// Opciones para el tipo de local
const localTypeOptions = [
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
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    nombreApellido: "",
    company: "",
    phone: "",
    email: "",
    tenesLocal: "",
    inscripcion: "",
    sucursales: "",
    antiguedad: "",
    localidad: "",
    mensaje: "",
    horarioLlamado: "mañana",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [submitError, setSubmitError] = useState("")
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isMessageExpanded, setIsMessageExpanded] = useState(false)
  const [formStarted, setFormStarted] = useState(false)
  const [showMensaje, setShowMensaje] = useState(false)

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

  const handleChange = useCallback(
    (name: string, value: string) => {
      if (!formStarted) {
        setFormStarted(true)
        trackFormStart("contact_form", getCurrentPage())
      }

      setFormData((prev) => ({ ...prev, [name]: value }))

      // Limpiar el error de validación cuando el usuario empiece a escribir
      if (errors[name]) {
        setErrors((prev) => ({ ...prev, [name]: "" }))
      }
    },
    [errors, formStarted],
  )

  const validatePhone = (phone: string) => {
    const phoneRegex = /^[\d\s\-+()]+$/
    return phoneRegex.test(phone) && phone.length >= 8
  }

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const validateStep1 = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.nombreApellido.trim()) newErrors.nombreApellido = "Este campo es requerido"
    if (!formData.phone.trim() || !validatePhone(formData.phone))
      newErrors.phone = "Por favor, ingresa un teléfono válido"
    if (!formData.email.trim() || !validateEmail(formData.email)) newErrors.email = "Por favor, ingresa un email válido"
    if (!formData.company.trim()) newErrors.company = "Este campo es requerido"
    if (!formData.tenesLocal) newErrors.tenesLocal = "Este campo es requerido"
    return newErrors
  }

  const validateStep2 = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.localidad.trim()) newErrors.localidad = "Este campo es requerido"

    const skipBusinessFields =
      formData.tenesLocal === "proveedor" || formData.tenesLocal === "quiero-arrancar" || formData.tenesLocal === "otro"

    if (!skipBusinessFields) {
      if (!formData.inscripcion) newErrors.inscripcion = "Este campo es requerido"
      if (!formData.sucursales) newErrors.sucursales = "Este campo es requerido"
      if (!formData.antiguedad) newErrors.antiguedad = "Este campo es requerido"
    }

    return newErrors
  }

  const handleNextStep = () => {
    const step1Errors = validateStep1()
    if (Object.keys(step1Errors).length > 0) {
      setErrors(step1Errors)
      return
    }
    setErrors({})
    setCurrentStep(2)
  }

  const handlePrevStep = () => {
    setCurrentStep(1)
    setErrors({})
  }

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault()

      const currentPage = getCurrentPage()

      const step2Errors = validateStep2()

      if (Object.keys(step2Errors).length > 0) {
        setErrors(step2Errors)
        return
      }

      setIsSubmitting(true)
      setSubmitError("")
      setErrors({})

      trackFormSubmitted("contact_form", currentPage)

      try {
        const dataToSubmit = {
          nombreApellido: formData.nombreApellido,
          telefono: formData.phone,
          email: formData.email,
          tenesLocal: formData.tenesLocal,
          inscripcion: formData.inscripcion,
          sucursales: formData.sucursales,
          antiguedad: formData.antiguedad,
          empresa: formData.company,
          localidad: formData.localidad,
          mensaje: formData.mensaje,
          horarioLlamado: formData.horarioLlamado,
        }

        console.log("[v0] Enviando formulario...")
        await submitFormToWebhook(dataToSubmit)

        console.log("[v0] Formulario enviado exitosamente")

        trackFormSuccess("contact_form", currentPage)
        setSubmitSuccess(true)

        onSuccess?.()

        setTimeout(() => {
          setFormData({
            nombreApellido: "",
            company: "",
            phone: "",
            email: "",
            tenesLocal: "",
            inscripcion: "",
            sucursales: "",
            antiguedad: "",
            localidad: "",
            mensaje: "",
            horarioLlamado: "mañana",
          })
          setCurrentStep(1)
          setFormStarted(false)
          setIsMessageExpanded(false)
          setShowMensaje(false)
        }, 1000)
      } catch (error) {
        console.error("[v0] Error al enviar el formulario:", error)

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

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center mb-4 md:mb-6">
      <div className="flex items-center space-x-2">
        <div
          className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-medium ${
            currentStep === 1 ? "bg-redfutura-red text-white" : "bg-gray-300 text-gray-600"
          }`}
        >
          1
        </div>
        <div className="w-8 h-0.5 bg-gray-300"></div>
        <div
          className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-medium ${
            currentStep === 2 ? "bg-redfutura-red text-white" : "bg-gray-300 text-gray-600"
          }`}
        >
          2
        </div>
      </div>
    </div>
  )

  const renderStep1 = () => (
    <div className="flex flex-col h-full">
      <div className="space-y-2 md:space-y-2.5 flex-grow overflow-y-auto">
        <div>
          <label htmlFor="nombreApellido" className="block text-[11px] text-white md:text-gray-700 font-medium mb-0.5">
            Nombre y Apellido
          </label>
          <input
            id="nombreApellido"
            type="text"
            placeholder="Ingresá tu nombre completo"
            value={formData.nombreApellido}
            onChange={(e) => handleChange("nombreApellido", e.target.value)}
            className={`w-full px-3 py-2 h-11 text-[16px] bg-white border rounded-md transition-all ${
              errors.nombreApellido
                ? "border-red-500 focus:ring-2 focus:ring-red-500 focus:border-transparent"
                : formData.nombreApellido
                  ? "border-blue-gray-400 focus:ring-2 focus:ring-gray-600 focus:border-transparent"
                  : "border-gray-300 focus:ring-2 focus:ring-gray-600 focus:border-transparent"
            }`}
          />
        </div>

        <div>
          <label htmlFor="telefono" className="block text-[11px] font-medium text-white md:text-gray-700 mb-0.5">
            Teléfono
          </label>
          <input
            id="telefono"
            type="tel"
            placeholder="Ej: +54 9 11 1234-5678"
            value={formData.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            className={`w-full px-3 py-2 h-11 text-[16px] bg-white border rounded-md transition-all ${
              errors.phone
                ? "border-red-500 focus:ring-2 focus:ring-red-500 focus:border-transparent"
                : formData.phone
                  ? "border-blue-gray-400 focus:ring-2 focus:ring-gray-600 focus:border-transparent"
                  : "border-gray-300 focus:ring-2 focus:ring-gray-600 focus:border-transparent"
            }`}
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-[11px] font-medium text-white md:text-gray-700 mb-0.5">
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="tu@email.com"
            value={formData.email}
            onChange={(e) => handleChange("email", e.target.value)}
            className={`w-full px-3 py-2 h-11 text-[16px] bg-white border rounded-md transition-all ${
              errors.email
                ? "border-red-500 focus:ring-2 focus:ring-red-500 focus:border-transparent"
                : formData.email
                  ? "border-blue-gray-400 focus:ring-2 focus:ring-gray-600 focus:border-transparent"
                  : "border-gray-300 focus:ring-2 focus:ring-gray-600 focus:border-transparent"
            }`}
          />
        </div>

        <div>
          <label htmlFor="empresa" className="block text-[11px] font-medium text-white md:text-gray-700 mb-0.5">
            ¿Cómo se llama tu negocio?
          </label>
          <input
            id="empresa"
            type="text"
            placeholder="Nombre de tu comercio o emprendimiento"
            value={formData.company}
            onChange={(e) => handleChange("company", e.target.value)}
            className={`w-full px-3 py-2 h-11 text-[16px] bg-white border rounded-md transition-all ${
              errors.company
                ? "border-red-500 focus:ring-2 focus:ring-red-500 focus:border-transparent"
                : formData.company
                  ? "border-blue-gray-400 focus:ring-2 focus:ring-gray-600 focus:border-transparent"
                  : "border-gray-300 focus:ring-2 focus:ring-gray-600 focus:border-transparent"
            }`}
          />
        </div>

        <div>
          <label htmlFor="tenesLocal" className="block text-[11px] font-medium text-white md:text-gray-700 mb-0.5">
            ¿Tenés local?
          </label>
          <select
            id="tenesLocal"
            value={formData.tenesLocal}
            onChange={(e) => handleChange("tenesLocal", e.target.value)}
            className={`w-full px-3 py-2 h-11 text-[14px] bg-white border rounded-md appearance-none transition-all ${
              errors.tenesLocal
                ? "border-red-500 focus:ring-2 focus:ring-red-500 focus:border-transparent"
                : formData.tenesLocal
                  ? "border-blue-gray-400 focus:ring-2 focus:ring-gray-600 focus:border-transparent"
                  : "border-gray-300 focus:ring-2 focus:ring-gray-600 focus:border-transparent"
            }`}
          >
            <option value="">Seleccionar...</option>
            {localTypeOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex-shrink-0 pt-3 pb-4">
        <button
          type="button"
          onClick={handleNextStep}
          className="w-full bg-redfutura-red hover:bg-red-700 text-white font-medium rounded-md transition-colors flex items-center justify-center gap-2 h-11 text-sm"
        >
          Siguiente
          <ChevronRight className="w-4 h-4" />
        </button>
        <p className="text-[9px] text-gray-400 md:text-gray-500 text-center px-2 mt-1.5">
          Al hacer click acepto recibir comunicaciones
        </p>
      </div>
    </div>
  )

  const renderStep2 = () => {
    const shouldHideBusinessFields =
      formData.tenesLocal === "proveedor" || formData.tenesLocal === "quiero-arrancar" || formData.tenesLocal === "otro"

    return (
      <div className="flex flex-col h-full">
        <div className="space-y-2 md:space-y-2.5 flex-grow overflow-y-auto">
          <div>
            <label htmlFor="localidad" className="block text-[11px] font-medium text-white md:text-gray-700 mb-0.5">
              Localidad
            </label>
            <input
              id="localidad"
              type="text"
              placeholder="Ciudad o localidad"
              value={formData.localidad}
              onChange={(e) => handleChange("localidad", e.target.value)}
              className={`w-full px-3 py-2 h-11 text-[16px] bg-white border rounded-md transition-all ${
                errors.localidad
                  ? "border-red-500 focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  : formData.localidad
                    ? "border-blue-gray-400 focus:ring-2 focus:ring-gray-600 focus:border-transparent"
                    : "border-gray-300 focus:ring-2 focus:ring-gray-600 focus:border-transparent"
              }`}
            />
          </div>

          {!shouldHideBusinessFields && (
            <>
              <div>
                <label
                  htmlFor="inscripcion"
                  className="block text-[11px] font-medium text-white md:text-gray-700 mb-0.5"
                >
                  ¿Cómo estás inscripto?
                </label>
                <select
                  id="inscripcion"
                  value={formData.inscripcion}
                  onChange={(e) => handleChange("inscripcion", e.target.value)}
                  className={`w-full px-3 py-2 h-11 text-[14px] bg-white border rounded-md appearance-none transition-all ${
                    errors.inscripcion
                      ? "border-red-500 focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      : formData.inscripcion
                        ? "border-blue-gray-400 focus:ring-2 focus:ring-gray-600 focus:border-transparent"
                        : "border-gray-300 focus:ring-2 focus:ring-gray-600 focus:border-transparent"
                  }`}
                >
                  <option value="">Seleccionar...</option>
                  {inscripcionOptions.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="sucursales"
                  className="block text-[11px] font-medium text-white md:text-gray-700 mb-0.5"
                >
                  ¿Cuántas sucursales tenés?
                </label>
                <select
                  id="sucursales"
                  value={formData.sucursales}
                  onChange={(e) => handleChange("sucursales", e.target.value)}
                  className={`w-full px-3 py-2 h-11 text-[14px] bg-white border rounded-md appearance-none transition-all ${
                    errors.sucursales
                      ? "border-red-500 focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      : formData.sucursales
                        ? "border-blue-gray-400 focus:ring-2 focus:ring-gray-600 focus:border-transparent"
                        : "border-gray-300 focus:ring-2 focus:ring-gray-600 focus:border-transparent"
                  }`}
                >
                  <option value="">Seleccionar...</option>
                  {sucursalesOptions.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="antiguedad"
                  className="block text-[11px] font-medium text-white md:text-gray-700 mb-0.5"
                >
                  ¿Cuál es tu antigüedad en el rubro?
                </label>
                <select
                  id="antiguedad"
                  value={formData.antiguedad}
                  onChange={(e) => handleChange("antiguedad", e.target.value)}
                  className={`w-full px-3 py-2 h-11 text-[14px] bg-white border rounded-md appearance-none transition-all ${
                    errors.antiguedad
                      ? "border-red-500 focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      : formData.antiguedad
                        ? "border-blue-gray-400 focus:ring-2 focus:ring-gray-600 focus:border-transparent"
                        : "border-gray-300 focus:ring-2 focus:ring-gray-600 focus:border-transparent"
                  }`}
                >
                  <option value="">Seleccionar...</option>
                  {antiguedadOptions.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </>
          )}

          {!isMessageExpanded && (
            <button
              type="button"
              onClick={() => setIsMessageExpanded(true)}
              className="text-white md:text-gray-700 text-xs underline text-left"
            >
              + Agregar mensaje opcional
            </button>
          )}

          {isMessageExpanded && (
            <div>
              <div className="flex items-center justify-between mb-0.5">
                <label htmlFor="mensaje" className="block text-[11px] font-medium text-white md:text-gray-700">
                  Mensaje adicional (opcional)
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setIsMessageExpanded(false)
                    handleChange("mensaje", "")
                  }}
                  className="text-white md:text-gray-500 hover:text-gray-700"
                  aria-label="Cerrar mensaje adicional"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <textarea
                id="mensaje"
                placeholder="Escribí tu mensaje aquí..."
                rows={3}
                value={formData.mensaje}
                onChange={(e) => handleChange("mensaje", e.target.value)}
                className="w-full px-3 py-2 text-[16px] bg-white border border-gray-300 rounded-md focus:ring-2 focus:ring-gray-600 focus:border-transparent resize-none"
              />
            </div>
          )}
        </div>

        <div className="flex-shrink-0 pt-3 pb-4">
          <div className="flex gap-2 w-full">
            <button
              type="button"
              onClick={handlePrevStep}
              className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium rounded-md transition-colors h-11 px-4"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 bg-redfutura-red hover:bg-red-700 text-white font-medium rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed h-11 text-sm flex items-center justify-center gap-1"
            >
              {isSubmitting ? "Enviando..." : "Enviar"}
            </button>
          </div>
          <p className="text-[9px] text-gray-400 md:text-gray-500 text-center px-2 mt-1.5">
            Al hacer click acepto recibir comunicaciones
          </p>
        </div>
      </div>
    )
  }

  const renderForm = () => (
    <div className="shadow-lg rounded-xl overflow-hidden">
      <div className="flex flex-col md:flex-row">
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

        <div className="bg-redfutura-blue md:bg-white pt-24 pb-8 md:pt-6 md:pb-6 p-4 sm:p-6 md:p-6 lg:p-8 w-full md:w-1/2 flex flex-col h-[calc(100vh-32px)] md:h-auto md:min-h-[630px]">
          {submitSuccess ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center max-w-md mx-auto">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white md:bg-green-100 mb-6 mx-auto shadow-lg">
                  <svg
                    className="h-10 w-10 text-green-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white md:text-redfutura-blue mb-3">
                  ¡Gracias por tu interés!
                </h3>
                <p className="text-white md:text-gray-600 text-base md:text-lg leading-relaxed">
                  Recibimos tu consulta. Nos pondremos en contacto a la brevedad.
                </p>
              </div>
            </div>
          ) : (
            <>
              <div className="block md:hidden mb-6 text-center flex-shrink-0 px-8">
                <p className="text-white md:text-gray-600 text-xs font-bold">
                  Dejanos tus datos y a la brevedad nos comunicamos con vos
                </p>
              </div>

              <div className="flex-shrink-0">{renderStepIndicator()}</div>

              <div className="flex-grow flex flex-col overflow-hidden">
                <form onSubmit={handleSubmit} className="flex flex-col h-full">
                  {currentStep === 1 ? renderStep1() : renderStep2()}
                </form>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )

  useEffect(() => {
    const shouldAutoExpand =
      formData.tenesLocal === "proveedor" || formData.tenesLocal === "quiero-arrancar" || formData.tenesLocal === "otro"

    if (shouldAutoExpand && currentStep === 2) {
      setIsMessageExpanded(true)
    }
  }, [formData.tenesLocal, currentStep])

  return renderForm()
}
