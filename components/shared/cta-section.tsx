"use client"

import type React from "react"
import { useContactModal } from "@/contexts/contact-modal-context"
import { MessageCircleQuestionIcon } from "lucide-react"

interface CTASectionProps {
  buttonText?: string
}

export default function CTASection({ buttonText = "Agenda un llamado gratis" }: CTASectionProps) {
  const { openModal } = useContactModal()

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    openModal()
  }

  return (
    <section className="py-20 bg-gradient-to-r from-redfutura-blue to-redfutura-blue-light text-white">
      <div className="content-container relative overflow-hidden">
        {/* Elementos decorativos de fondo */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-redfutura-red opacity-10 rounded-full translate-y-1/2 -translate-x-1/2"></div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
          <div className="flex items-center gap-6 md:w-2/3">
            <div className="hidden md:flex bg-white/10 rounded-full p-5">
              <MessageCircleQuestionIcon className="h-10 w-10 text-white" />
            </div>

            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">¿Tenés dudas?</h2>
              <p className="text-white/90 text-lg max-w-2xl">
                Estamos para ayudarte. Agenda un llamado con nuestro equipo y te responderemos todas tus consultas.
              </p>
            </div>
          </div>

          <div className="md:w-1/3 flex justify-center md:justify-end mt-6 md:mt-0">
            <button
              onClick={handleClick}
              className="bg-gradient-to-r from-redfutura-red to-redfutura-red-bright hover:from-redfutura-red-dark hover:to-redfutura-red text-white font-medium py-4 px-8 rounded-md shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 text-lg"
            >
              {buttonText}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
