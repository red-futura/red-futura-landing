"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { X } from "lucide-react"
import { useExitIntent } from "@/contexts/exit-intent-context"
import { useAnalytics } from "@/hooks/use-analytics"

export default function ExitIntentPopup() {
  const { isExitIntentShown, hideExitIntent } = useExitIntent()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [isClosing, setIsClosing] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
  })
  const [validationErrors, setValidationErrors] = useState<Record<string, boolean>>({})
  const modalRef = useRef<HTMLDivElement>(null)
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

  // Función para cerrar el popup con animación
  const closePopup = () => {
    setIsClosing(true)
    // Esperar a que termine la animación antes de ocultar completamente
    setTimeout(() => {
      hideExitIntent()
      setIsClosing(false)
    }, 300)
  }

  // Cerrar el modal al presionar Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (submitSuccess) {
          setSubmitSuccess(false)
        } else {
          closePopup()
        }
      }
    }

    if (isExitIntentShown || submitSuccess) {
      document.addEventListener("keydown", handleEscape)
      // Bloquear el scroll del body cuando el modal está abierto
      document.body.style.overflow = "hidden"
    }

    return () => {
      document.removeEventListener("keydown", handleEscape)
      // Restaurar el scroll cuando el componente se desmonta o el modal se cierra
      document.body.style.overflow = "auto"
    }
  }, [isExitIntentShown, submitSuccess])

  // Cerrar el modal al hacer clic fuera de él
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (submitSuccess) {
      setSubmitSuccess(false)
      return
    }

    if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
      closePopup()
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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
  }

  const validatePhone = (phone: string) => {
    // Permitir solo números, +, espacios, guiones y paréntesis
    const phoneRegex = /^[\d\s\-+$$$$]+$/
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

    return errors
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validar formulario
    const errors = validateForm()

    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors)
      return
    }

    setIsSubmitting(true)
    setValidationErrors({})

    try {
      // Simulamos un delay para mostrar el estado de carga
      await new Promise((resolve) => setTimeout(resolve, 1000))

      console.log("Datos del formulario enviados:", formData)
      trackFormSubmit("contact_form_popup")

      // Cerrar el popup primero
      closePopup()

      // Mostrar mensaje de éxito después de cerrar
      setTimeout(() => {
        setSubmitSuccess(true)
        setFormData({
          name: "",
          phone: "",
          email: "",
        })
      }, 300)
    } catch (error) {
      console.error("Error al enviar el formulario:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const closeSuccessMessage = () => {
    setSubmitSuccess(false)
  }

  // Mostrar mensaje de éxito independiente
  if (submitSuccess) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden border border-gray-100 relative">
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
      </div>
    )
  }

  if (!isExitIntentShown) return null

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm transition-opacity duration-300 ${
        isClosing ? "opacity-0" : "opacity-100"
      }`}
      onClick={handleBackdropClick}
    >
      <div
        ref={modalRef}
        className={`bg-white !rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden border border-gray-100 transition-all duration-300 ${
          isClosing ? "opacity-0 scale-95" : "opacity-100 scale-100"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute top-4 right-4 z-10">
          <button
            onClick={closePopup}
            className="bg-white/90 hover:bg-white text-gray-500 hover:text-redfutura-red p-1.5 !rounded-full focus:outline-none transition-colors shadow-sm hover:shadow-md"
            aria-label="Cerrar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-8">
          <div className="flex flex-col items-center mb-4">
            <h2 className="text-xl font-bold text-center text-redfutura-blue mb-2">
              ¡Esperá! No te vayas, te queremos ayudar a
              <br />
              <span className="font-bold">crecer tu negocio</span>!
            </h2>
            <p className="text-redfutura-blue text-center text-sm mb-4">
              Si nos dejas tus datos, agendamos gratis una llamada de introduccion
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Nombre y apellido"
                className={`w-full px-3 py-2 text-sm !rounded-md border transition-all ${
                  validationErrors.name
                    ? "border-red-500 focus:ring-red-500 focus:border-red-500"
                    : "border-gray-300 focus:ring-redfutura-blue focus:border-transparent"
                } focus:outline-none focus:ring-2`}
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="Teléfono"
                className={`w-full px-3 py-2 text-sm !rounded-md border transition-all ${
                  validationErrors.phone
                    ? "border-red-500 focus:ring-red-500 focus:border-red-500"
                    : "border-gray-300 focus:ring-redfutura-blue focus:border-transparent"
                } focus:outline-none focus:ring-2`}
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Email"
                className={`w-full px-3 py-2 text-sm !rounded-md border transition-all ${
                  validationErrors.email
                    ? "border-red-500 focus:ring-red-500 focus:border-red-500"
                    : "border-gray-300 focus:ring-redfutura-blue focus:border-transparent"
                } focus:outline-none focus:ring-2`}
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="pt-3">
              <button
                type="submit"
                className="w-full bg-redfutura-red hover:bg-redfutura-red-dark text-white font-bold py-3 px-6 !rounded-md transition-all disabled:opacity-70 shadow-md hover:shadow-lg"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center">
                    <svg
                      className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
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
                  "Quiero crecer mi negocio"
                )}
              </button>
            </div>

            <p className="text-xs text-gray-500 text-center mt-1">
              Al enviar este formulario, aceptas recibir comunicaciones de Red Futura.
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}
