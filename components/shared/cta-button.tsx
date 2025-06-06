"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { useContactModal } from "@/contexts/contact-modal-context"
import { trackCTAContactForm } from "@/services/events"
import { ChevronRight } from "lucide-react"

interface CTAButtonProps {
  children: React.ReactNode
  ctaType?: string
  location?: string
  page?: string
  element?: string
  variant?: "primary" | "secondary" | "link"
  showChevron?: "always" | "mobile-only" | "never"
  className?: string
  onClick?: (e: React.MouseEvent) => void
}

export default function CTAButton({
  children,
  ctaType,
  location,
  page,
  element,
  variant = "primary",
  showChevron = "mobile-only", // Valor por defecto cambiado a mobile-only
  className = "",
  onClick,
}: CTAButtonProps) {
  const { openModal } = useContactModal()
  const [isMobile, setIsMobile] = useState(false)

  // Detectar si es mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }

    // Comprobar al inicio
    checkMobile()

    // Comprobar al cambiar el tamaño de la ventana
    window.addEventListener("resize", checkMobile)

    return () => {
      window.removeEventListener("resize", checkMobile)
    }
  }, [])

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()

    // Determinar página actual si no se proporciona
    const currentPage = page || getCurrentPage()

    // Determinar elemento si no se proporciona
    const elementName = element || `${ctaType}_${location}` || "cta_button"

    // Trackear el evento
    trackCTAContactForm(currentPage, elementName)

    // Ejecutar onClick personalizado si existe
    if (onClick) {
      onClick(e)
    } else {
      // Comportamiento por defecto: abrir modal
      openModal()
    }
  }

  const getCurrentPage = (): string => {
    if (typeof window === "undefined") return "unknown"

    const pathname = window.location.pathname
    if (pathname === "/" || pathname === "/home") return "home"
    if (pathname === "/integrantes") return "integrantes"
    if (pathname === "/productos") return "productos"
    if (pathname === "/proveedores") return "proveedores"
    return pathname.replace("/", "") || "unknown"
  }

  const baseClasses =
    "inline-flex items-center justify-center font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2"

  const variantClasses = {
    primary:
      "bg-redfutura-red hover:bg-redfutura-red-dark text-white shadow-sm hover:shadow-lg focus:ring-redfutura-red",
    secondary:
      "bg-white hover:bg-gray-50 text-redfutura-blue border border-redfutura-blue shadow-sm hover:shadow-lg focus:ring-redfutura-blue",
    link: "text-redfutura-blue hover:text-redfutura-red-dark underline-offset-4 hover:underline focus:ring-redfutura-blue",
  }

  // Determinar si mostrar la flecha según la configuración y el tamaño de pantalla
  const shouldShowChevron = showChevron === "always" || (showChevron === "mobile-only" && isMobile)

  return (
    <button onClick={handleClick} className={`group ${baseClasses} ${variantClasses[variant]} ${className}`}>
      <span>{children}</span>
      {shouldShowChevron && <ChevronRight className="ml-2 h-4 w-4" />}
    </button>
  )
}
