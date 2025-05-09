"use client"

import { useState, useEffect } from "react"
import type React from "react"
import { MessageSquareText } from "lucide-react"
import { animateOnScroll } from "@/utils/animation-utils"

export default function LastCall() {
  const [email, setEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  useEffect(() => {
    // Inicializar animaciones basadas en scroll
    const cleanup = animateOnScroll(".last-call-animate", "reveal active", 20, true)

    return () => {
      cleanup()
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Simulamos un delay para mostrar el estado de carga
      await new Promise((resolve) => setTimeout(resolve, 1000))

      console.log("Email enviado:", email)
      setSubmitSuccess(true)
      setEmail("")

      // Resetear el estado después de 3 segundos
      setTimeout(() => {
        setSubmitSuccess(false)
      }, 3000)
    } catch (error) {
      console.error("Error al enviar el formulario:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="py-20 bg-redfutura-blue bg-opacity-10">
      <div className="content-container max-w-4xl mx-auto">
        <div className="text-center mb-8 last-call-animate">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-redfutura-blue to-redfutura-blue-light mb-4 transform transition-all duration-500 hover:scale-110">
            <MessageSquareText className="h-8 w-8 text-white" />
          </div>

          <h2 className="text-2xl md:text-3xl font-bold mb-3 text-redfutura-blue">
            ¿Querés enterarte de todas las novedades?
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto">
            Dejanos tu email y te mantendremos informado sobre ofertas y oportunidades exclusivas
          </p>
        </div>

        {submitSuccess ? (
          <div className="max-w-md mx-auto bg-green-50 border border-green-200 rounded-lg p-4 flex items-center last-call-animate animate-scale">
            <svg className="h-5 w-5 text-green-600 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <p className="text-green-700">¡Gracias por suscribirte! Te mantendremos informado.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-md mx-auto last-call-animate">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-grow">
                <input
                  type="email"
                  id="email"
                  placeholder="Ingresa tu email"
                  className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-redfutura-blue focus:border-transparent transition-all"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <button
                type="submit"
                className="bg-redfutura-red hover:bg-redfutura-red-dark text-white font-medium py-3 px-6 rounded-md shadow-sm hover:shadow-lg transition-all duration-150 whitespace-nowrap"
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
                  "Suscribirme"
                )}
              </button>
            </div>
            <p className="text-xs text-gray-500 text-center mt-3">
              Al enviar este formulario, aceptas recibir comunicaciones de Red Futura.
            </p>
          </form>
        )}
      </div>
    </section>
  )
}
