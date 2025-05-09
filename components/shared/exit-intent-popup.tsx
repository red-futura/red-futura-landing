"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { X } from "lucide-react"
import { useExitIntent } from "@/contexts/exit-intent-context"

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
  const modalRef = useRef<HTMLDivElement>(null)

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
      if (e.key === "Escape") closePopup()
    }

    if (isExitIntentShown) {
      document.addEventListener("keydown", handleEscape)
      // Bloquear el scroll del body cuando el modal está abierto
      document.body.style.overflow = "hidden"
    }

    return () => {
      document.removeEventListener("keydown", handleEscape)
      // Restaurar el scroll cuando el componente se desmonta o el modal se cierra
      document.body.style.overflow = "auto"
    }
  }, [isExitIntentShown, hideExitIntent])

  // Cerrar el modal al hacer clic fuera de él
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
      closePopup()
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Simulamos un delay para mostrar el estado de carga
      await new Promise((resolve) => setTimeout(resolve, 1000))

      console.log("Datos del formulario enviados:", formData)
      setSubmitSuccess(true)
      setFormData({
        name: "",
        phone: "",
        email: "",
      })

      // Cerrar el modal después de un breve retraso
      setTimeout(() => {
        closePopup()
        // Resetear el estado de éxito para futuras aperturas
        setTimeout(() => setSubmitSuccess(false), 500)
      }, 2000)
    } catch (error) {
      console.error("Error al enviar el formulario:", error)
    } finally {
      setIsSubmitting(false)
    }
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

          {submitSuccess ? (
            <div className="text-center py-4">
              <div className="inline-flex items-center justify-center w-12 h-12 !rounded-full bg-green-100 mb-3">
                <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-redfutura-blue mb-1">¡Gracias por contactarnos!</h3>
              <p className="text-sm text-gray-600">Te llamaremos a la brevedad.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Nombre y apellido"
                  className="w-full px-3 py-2 text-sm !rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-redfutura-blue focus:border-transparent transition-all"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="Teléfono"
                  className="w-full px-3 py-2 text-sm !rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-redfutura-blue focus:border-transparent transition-all"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Email"
                  className="w-full px-3 py-2 text-sm !rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-redfutura-blue focus:border-transparent transition-all"
                  value={formData.email}
                  onChange={handleChange}
                  required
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
          )}
        </div>

        {/* Botón de cierre en la parte inferior */}
        <div className="px-8 pb-6 pt-2 text-center">
          <button onClick={closePopup} className="text-sm text-gray-500 hover:text-redfutura-red transition-colors">
            No, gracias. Cerrar ventana
          </button>
        </div>
      </div>
    </div>
  )
}
