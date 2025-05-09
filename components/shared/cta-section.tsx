"use client"

import type React from "react"
import { useContactModal } from "@/contexts/contact-modal-context"
import { MessageCircleQuestionIcon } from "lucide-react"
import { useEffect, useState } from "react"
import { animateOnScroll } from "@/utils/animation-utils"

interface CTASectionProps {
  buttonText?: string
}

export default function CTASection({ buttonText = "Agenda un llamado gratis" }: CTASectionProps) {
  const { openModal } = useContactModal()
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Inicializar animaciones basadas en scroll
    const cleanup = animateOnScroll(".cta-animate", "reveal active", 20, true)

    // Establecer visibilidad después de un breve retraso para permitir la animación
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 100)

    return () => {
      cleanup()
      clearTimeout(timer)
    }
  }, [])

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    openModal()
  }

  return (
    <section className="py-20 bg-gradient-to-r from-redfutura-blue to-redfutura-blue-light text-white overflow-hidden">
      <div className="content-container relative">
        {/* Elementos decorativos de fondo con animación */}
        <div
          className={`absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/2 transition-transform duration-750 ${
            isVisible ? "scale-100" : "scale-0"
          }`}
        ></div>
        <div
          className={`absolute bottom-0 left-0 w-48 h-48 bg-redfutura-red opacity-10 rounded-full translate-y-1/2 -translate-x-1/2 transition-transform duration-750 ${
            isVisible ? "scale-100" : "scale-0"
          }`}
        ></div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
          <div className="flex items-center gap-6 md:w-2/3 cta-animate reveal-left">
            <div className="hidden md:flex bg-white/10 rounded-full p-5 transition-all duration-150 hover:bg-white/20">
              <MessageCircleQuestionIcon className="h-10 w-10 text-white" />
            </div>

            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">¿Tenés dudas?</h2>
              <p className="text-white/90 text-lg max-w-2xl">
                Estamos para ayudarte. Agenda un llamado con nuestro equipo y te responderemos todas tus consultas.
              </p>
            </div>
          </div>

          <div className="md:w-1/3 flex justify-center md:justify-end mt-6 md:mt-0 cta-animate reveal-right">
            <button
              onClick={handleClick}
              className="bg-redfutura-red hover:bg-redfutura-red-dark text-white font-medium py-4 px-8 rounded-md shadow-sm hover:shadow-lg transition-all duration-150 text-lg"
            >
              {buttonText}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
