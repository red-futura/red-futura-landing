"use client"

import type React from "react"

import { useAnalytics } from "@/hooks/use-analytics"
import { useContactModal } from "@/contexts/contact-modal-context"

interface TrackedCTAButtonProps {
  children: React.ReactNode
  ctaType: string
  location: string
  className?: string
  href?: string
}

export default function TrackedCTAButton({
  children,
  ctaType,
  location,
  className = "",
  href = "#",
}: TrackedCTAButtonProps) {
  const { trackCTAClick } = useAnalytics()
  const { openModal } = useContactModal()

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    trackCTAClick(ctaType, location)
    openModal()
  }

  return (
    <a href={href} onClick={handleClick} className={className}>
      {children}
    </a>
  )
}
