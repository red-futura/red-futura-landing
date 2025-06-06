"use client"

import type React from "react"

import { useContactModal } from "@/contexts/contact-modal-context"
import { useAnalytics } from "@/hooks/use-analytics"
import { ChevronRight } from "lucide-react"

interface TrackedCTAButtonProps {
  children: React.ReactNode
  ctaType: string
  location: string
  className?: string
  variant?: "button" | "link"
  showChevron?: "always" | "mobile" | "never"
}

export default function TrackedCTAButton({
  children,
  ctaType,
  location,
  className = "",
  variant = "button",
  showChevron = "mobile",
}: TrackedCTAButtonProps) {
  const { openModal } = useContactModal()
  const { trackCTAClick } = useAnalytics()

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    trackCTAClick(ctaType, location)
    openModal()
  }

  // Determinar si mostrar el chevron
  const shouldShowChevron = showChevron === "always" || (showChevron === "mobile" && true)

  // Renderizar como link o como botón según la prop variant
  if (variant === "link") {
    return (
      <a href="#" onClick={handleClick} className={`${className} inline-flex items-center justify-center gap-2 group`}>
        {children}
        {shouldShowChevron && (
          <ChevronRight
            className={`h-4 w-4 transition-transform group-hover:translate-x-1 ${showChevron === "mobile" ? "sm:hidden" : ""}`}
          />
        )}
      </a>
    )
  }

  return (
    <div className="text-center">
      <button onClick={handleClick} className={`${className} inline-flex items-center justify-center gap-2 group`}>
        {children}
        {shouldShowChevron && (
          <ChevronRight
            className={`h-4 w-4 transition-transform group-hover:translate-x-1 ${showChevron === "mobile" ? "sm:hidden" : ""}`}
          />
        )}
      </button>
    </div>
  )
}
