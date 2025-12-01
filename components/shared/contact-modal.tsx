"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { X } from "lucide-react"
import { useContactModal } from "@/contexts/contact-modal-context"
import ContactForm from "./contact-form"

export default function ContactModal() {
  const { isOpen, closeModal } = useContactModal()
  const modalRef = useRef<HTMLDivElement>(null)
  const [showSuccess, setShowSuccess] = useState(false)

  // Cerrar el modal al presionar Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal()
    }

    if (isOpen) {
      document.addEventListener("keydown", handleEscape)
      // Bloquear el scroll del body cuando el modal está abierto
      document.body.style.overflow = "hidden"
    }

    return () => {
      document.removeEventListener("keydown", handleEscape)
      // Restaurar el scroll cuando el componente se desmonta o el modal se cierra
      document.body.style.overflow = "auto"
    }
  }, [isOpen, closeModal])

  // Auto-cerrar el mensaje de éxito después de 5 segundos
  useEffect(() => {
    if (showSuccess) {
      const timer = setTimeout(() => {
        setShowSuccess(false)
        closeModal()
      }, 5000)
      return () => clearTimeout(timer)
    }
  }, [showSuccess, closeModal])

  // Cerrar el modal al hacer clic fuera de él
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (showSuccess) {
      // Si está mostrando el mensaje de éxito, cerrar todo
      setShowSuccess(false)
      closeModal()
      return
    }
    if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
      closeModal()
    }
  }

  const handleSuccess = () => {
    setShowSuccess(true)
  }

  const closeSuccessMessage = () => {
    setShowSuccess(false)
    closeModal()
  }

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/60 md:p-4 backdrop-blur-sm transition-all duration-300 animate-in fade-in"
      onClick={handleBackdropClick}
    >
      <div
        ref={modalRef}
        className="bg-redfutura-blue md:bg-white shadow-2xl w-screen md:w-full h-[75dvh] md:h-auto md:max-h-[90vh] md:max-w-4xl rounded-t-3xl md:rounded-2xl overflow-hidden transform transition-all duration-300 ease-out border-0 md:border md:border-gray-100 animate-in slide-in-from-bottom md:slide-in-from-bottom-0"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute top-3 right-3 z-10">
          <button
            onClick={showSuccess ? closeSuccessMessage : closeModal}
            className="bg-white/90 hover:bg-white text-gray-500 hover:text-redfutura-red p-2 !rounded-full focus:outline-none transition-colors shadow-sm hover:shadow-md"
            aria-label="Cerrar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {showSuccess ? (
          <div className="flex flex-col md:flex-row h-full">
            {/* Left side - Dark blue panel (visible on desktop) */}
            <div className="hidden md:flex md:w-1/2 bg-redfutura-blue p-8 lg:p-12 flex-col justify-center">
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4 leading-tight">
                Te queremos ayudar a crecer tu negocio
              </h2>
              <p className="text-base text-white/90 mb-8">Dejanos tus datos y nos comunicamos a la brevedad con vos</p>

              <ul className="space-y-4 mb-12">
                <li className="flex items-start gap-3">
                  <svg className="h-6 w-6 text-white flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-white">Juntá fuerzas con más de 170 comercios</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="h-6 w-6 text-white flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-white">Mejorá tus márgenes</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="h-6 w-6 text-white flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-white">Comprá directo</span>
                </li>
              </ul>

              <div className="flex items-center gap-3">
                <img
                  src="/images/whatsapp-20image-202024-11-08-20at-2010.png"
                  alt="Jorge Pocztaruk"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="text-white font-semibold">Jorge Pocztaruk</p>
                  <p className="text-white/80 text-sm">Fundador, Red Futura</p>
                </div>
              </div>
            </div>

            {/* Right side - Success message (centered in white panel) */}
            <div className="bg-redfutura-blue md:bg-white w-full md:w-1/2 flex items-center justify-center px-4 md:px-8 py-12">
              <div className="text-center max-w-md mx-auto">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white md:bg-green-100 mb-6 mx-auto shadow-lg">
                  <svg className="h-10 w-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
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
          </div>
        ) : (
          <div className="h-full overflow-y-auto">
            <ContactForm onSuccess={handleSuccess} />
          </div>
        )}
      </div>
    </div>
  )
}
