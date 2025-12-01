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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 md:p-4 backdrop-blur-sm transition-all duration-300 animate-in fade-in"
      onClick={handleBackdropClick}
    >
      <div
        ref={modalRef}
        className="bg-redfutura-blue md:bg-white shadow-2xl w-screen md:w-full max-h-[97vh] md:max-h-[90vh] h-auto md:max-w-5xl rounded-t-3xl md:rounded-2xl overflow-hidden transform transition-all duration-300 ease-out border-0 md:border md:border-gray-100 animate-in slide-in-from-bottom md:slide-in-from-bottom-0"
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
          <div className="h-full min-h-[520px] flex items-center justify-center px-4 md:px-8 py-12">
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
        ) : (
          <div className="h-full md:h-auto md:max-h-[90vh] overflow-y-auto">
            <ContactForm onSuccess={handleSuccess} />
          </div>
        )}
      </div>
    </div>
  )
}
