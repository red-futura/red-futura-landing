"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

interface ExitIntentContextType {
  isExitIntentShown: boolean
  showExitIntent: () => void
  hideExitIntent: () => void
  setExitIntentShown: (value: boolean) => void
  setUserInteractedWithCTA: (value: boolean) => void
}

const ExitIntentContext = createContext<ExitIntentContextType | undefined>(undefined)

export function ExitIntentProvider({ children }: { children: ReactNode }) {
  const [isExitIntentShown, setIsExitIntentShown] = useState(false)
  const [hasTriggered, setHasTriggered] = useState(false)
  const [userInteractedWithCTA, setUserInteractedWithCTA] = useState(false)

  const showExitIntent = () => {
    // No mostrar el popup si el usuario ya interactuó con un CTA
    if (!hasTriggered && !userInteractedWithCTA) {
      console.log("Showing exit intent popup")
      setIsExitIntentShown(true)
      setHasTriggered(true)
      // Guardar en sessionStorage para no mostrar de nuevo en la misma sesión
      if (typeof window !== "undefined") {
        sessionStorage.setItem("exitIntentShown", "true")
      }
    } else if (userInteractedWithCTA) {
      console.log("Exit intent suppressed - user already interacted with CTA")
    }
  }

  const hideExitIntent = () => setIsExitIntentShown(false)

  // Modificar el useEffect que configura la detección de exit intent
  // Añadir una bandera para desactivar temporalmente la funcionalidad

  // Reemplazar el useEffect principal que configura los event listeners con:
  useEffect(() => {
    if (typeof window === "undefined") return

    // Verificar si ya se mostró en esta sesión o si el usuario ya interactuó con un CTA
    const hasShown = sessionStorage.getItem("exitIntentShown") === "true"
    const hasInteracted = sessionStorage.getItem("userInteractedWithCTA") === "true"

    if (hasShown) {
      setHasTriggered(true)
      return
    }

    if (hasInteracted) {
      setUserInteractedWithCTA(true)
      return
    }

    console.log("Exit intent detection disabled by request")

    // DESACTIVADO: No configuramos los event listeners ni temporizadores
    // Cuando quieras reactivarlo, simplemente elimina este return
    return

    // El código siguiente está comentado para referencia pero no se ejecutará
    /*
    console.log("Setting up exit intent detection")

    // Función para detectar cuando el mouse sale de la ventana
    const handleMouseLeave = (e: MouseEvent) => {
      // Verificar si el mouse sale por la parte superior de la ventana
      if (e.clientY <= 5) {
        console.log("Mouse left through top of viewport, triggering exit intent")
        showExitIntent()
      }
    }

    // Función para detectar movimiento del mouse cerca del borde superior
    const handleMouseMove = (e: MouseEvent) => {
      // Si el mouse está muy cerca del borde superior y se mueve rápido hacia arriba
      if (e.clientY < 10 && e.movementY < -5) {
        console.log("Fast upward movement near top edge detected, triggering exit intent")
        showExitIntent()
      }
    }

    // Backup: mostrar después de cierto tiempo de inactividad (30 segundos)
    let inactivityTimer: NodeJS.Timeout | null = null
    const resetInactivityTimer = () => {
      if (inactivityTimer) clearTimeout(inactivityTimer)
      inactivityTimer = setTimeout(() => {
        console.log("Inactivity timeout reached, triggering exit intent")
        showExitIntent()
      }, 30000) // 30 segundos de inactividad
    }

    // Reiniciar el temporizador de inactividad cuando hay actividad
    const handleActivity = () => {
      resetInactivityTimer()
    }

    // Iniciar el temporizador de inactividad
    resetInactivityTimer()

    // Agregar event listeners para detectar actividad
    document.addEventListener("mousemove", handleActivity)
    document.addEventListener("keydown", handleActivity)
    document.addEventListener("click", handleActivity)
    document.addEventListener("scroll", handleActivity)

    // Esperar un tiempo antes de activar los detectores para evitar falsos positivos
    const setupTimer = setTimeout(() => {
      document.addEventListener("mouseleave", handleMouseLeave)
      document.addEventListener("mousemove", handleMouseMove)
      console.log("Exit intent detection active")
    }, 3000)

    // For testing: trigger after 60 seconds regardless
    const fallbackTimer = setTimeout(() => {
      if (!hasTriggered && !userInteractedWithCTA) {
        console.log("Fallback timer triggered after 60 seconds")
        showExitIntent()
      }
    }, 60000)

    return () => {
      clearTimeout(setupTimer)
      clearTimeout(fallbackTimer)
      if (inactivityTimer) clearTimeout(inactivityTimer)
      document.removeEventListener("mouseleave", handleMouseLeave)
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mousemove", handleActivity)
      document.removeEventListener("keydown", handleActivity)
      document.removeEventListener("click", handleActivity)
      document.removeEventListener("scroll", handleActivity)
    }
    */
  }, [hasTriggered, userInteractedWithCTA])

  // Efecto para guardar en sessionStorage cuando el usuario interactúa con un CTA
  useEffect(() => {
    if (userInteractedWithCTA && typeof window !== "undefined") {
      sessionStorage.setItem("userInteractedWithCTA", "true")
    }
  }, [userInteractedWithCTA])

  return (
    <ExitIntentContext.Provider
      value={{
        isExitIntentShown,
        showExitIntent,
        hideExitIntent,
        setExitIntentShown: setIsExitIntentShown,
        setUserInteractedWithCTA,
      }}
    >
      {children}
    </ExitIntentContext.Provider>
  )
}

export function useExitIntent() {
  const context = useContext(ExitIntentContext)
  if (context === undefined) {
    throw new Error("useExitIntent must be used within an ExitIntentProvider")
  }
  return context
}
