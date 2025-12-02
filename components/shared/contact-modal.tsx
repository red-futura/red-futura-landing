"use client"

import type React from "react"

import { useEffect, useRef } from "react"
import { X } from "lucide-react"
import { useContactModal } from "@/contexts/contact-modal-context"
import ContactForm from "./contact-form"

export default function ContactModal() {
  const { isOpen, closeModal } = useContactModal()
  const modalRef = useRef<HTMLDivElement>(null)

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

  // Cerrar el modal al hacer clic fuera de él
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
      closeModal()
    }
  }

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 md:p-4 backdrop-blur-sm transition-all duration-300 animate-in fade-in"
      onClick={handleBackdropClick}
    >
      <div
        ref={modalRef}
        className="bg-redfutura-blue md:bg-white shadow-2xl fixed inset-0 md:relative md:w-full md:h-auto md:max-h-[90vh] md:max-w-4xl md:rounded-2xl overflow-hidden transform transition-all duration-300 ease-out md:border md:border-gray-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute top-20 md:top-3 right-3 z-10">
          <button
            onClick={closeModal}
            className="bg-white/90 hover:bg-white text-gray-500 hover:text-redfutura-red p-1.5 md:p-2 !rounded-full focus:outline-none transition-colors shadow-sm hover:shadow-md"
            aria-label="Cerrar"
          >
            <X className="h-4 w-4 md:h-5 md:w-5" />
          </button>
        </div>

        <div className="overflow-y-auto h-full md:overflow-visible md:h-auto">
          <ContactForm />
        </div>
      </div>
    </div>
  )
}
