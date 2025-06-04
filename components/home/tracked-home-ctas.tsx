"use client"

import type React from "react"
import { ChevronRight } from "lucide-react"

import { useAnalytics } from "@/hooks/use-analytics"
import { useContactModal } from "@/contexts/contact-modal-context"

interface TrackedHomeCTAProps {
  children: React.ReactNode
  className?: string
}

export default function TrackedHomeCTA({ children, className = "" }: TrackedHomeCTAProps) {
  const { trackCTAClick } = useAnalytics()
  const { openModal } = useContactModal()

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    trackCTAClick("home_section", "home_page")
    openModal()
  }

  return (
    <a href="#" onClick={handleClick} className={`${className} flex items-center justify-center gap-2 group`}>
      {children}
      <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1 sm:hidden" />
    </a>
  )
}
