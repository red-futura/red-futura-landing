"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

interface ContactModalContextType {
  isOpen: boolean
  openModal: () => void
  closeModal: () => void
}

const ContactModalContext = createContext<ContactModalContextType | undefined>(undefined)

export function ContactModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)

  const openModal = () => {
    setIsOpen(true)
    // Marcar que el usuario interactuó con un CTA cuando abre el modal
    if (typeof window !== "undefined") {
      const exitIntentContext = document.querySelector("[data-exit-intent-context]")
      if (exitIntentContext) {
        // Usar un evento personalizado para comunicar con el contexto de exit intent
        window.dispatchEvent(new CustomEvent("userInteractedWithCTA"))
      }
    }
  }

  const closeModal = () => setIsOpen(false)

  return (
    <ContactModalContext.Provider value={{ isOpen, openModal, closeModal }}>{children}</ContactModalContext.Provider>
  )
}

export function useContactModal() {
  const context = useContext(ContactModalContext)
  if (context === undefined) {
    throw new Error("useContactModal must be used within a ContactModalProvider")
  }
  return context
}
