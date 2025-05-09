"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

type AnimationContextType = {
  hasSeenAnimations: boolean
  setHasSeenAnimations: (value: boolean) => void
}

const AnimationContext = createContext<AnimationContextType | undefined>(undefined)

export function AnimationProvider({ children }: { children: ReactNode }) {
  const [hasSeenAnimations, setHasSeenAnimations] = useState(false)

  // Al cargar, verificar si ya se han visto las animaciones
  useEffect(() => {
    // Verificar si estamos en el cliente
    if (typeof window !== "undefined") {
      const hasVisited = localStorage.getItem("hasSeenAnimations") === "true"
      setHasSeenAnimations(hasVisited)
    }
  }, [])

  // Guardar el estado en localStorage cuando cambia
  useEffect(() => {
    if (typeof window !== "undefined" && hasSeenAnimations) {
      localStorage.setItem("hasSeenAnimations", "true")
    }
  }, [hasSeenAnimations])

  return (
    <AnimationContext.Provider value={{ hasSeenAnimations, setHasSeenAnimations }}>
      {children}
    </AnimationContext.Provider>
  )
}

export function useAnimation() {
  const context = useContext(AnimationContext)
  if (context === undefined) {
    throw new Error("useAnimation must be used within an AnimationProvider")
  }
  return context
}
