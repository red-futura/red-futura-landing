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
}

export default function TrackedCTAButton({ children, ctaType, location, className = "" }: TrackedCTAButtonProps) {
  const { openModal } = useContactModal()
  const { trackCTAClick } = useAnalytics()

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    trackCTAClick(ctaType, location)
    openModal()
  }

  return (
    <div className="text-center">
      <button onClick={handleClick} className={`${className} inline-flex items-center justify-center gap-2 group`}>
        {children}
        <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1 sm:hidden" />
      </button>
    </div>
  )
}
