"use client"

import { useState, useEffect } from "react"
import { getComerciosCount } from "@/services/location-service"

export function useComerciosCount() {
  const [count, setCount] = useState(160) // Valor por defecto
  const [isLoading, setIsLoading] = useState(true)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    let isMounted = true

    const loadCount = async () => {
      try {
        const realCount = await getComerciosCount()

        if (isMounted) {
          // Redondear hacia abajo a la decena más cercana
          const roundedCount = Math.floor(realCount / 10) * 10
          setCount(roundedCount)
          setIsLoaded(true)
          setIsLoading(false)
        }
      } catch (error) {
        console.error("Error loading comercios count:", error)
        if (isMounted) {
          // Mantener el valor por defecto en caso de error
          setIsLoading(false)
        }
      }
    }

    // Cargar inmediatamente
    loadCount()

    return () => {
      isMounted = false
    }
  }, [])

  const getText = (template: string) => {
    return template.replace("{count}", count.toString())
  }

  return {
    count,
    isLoading,
    isLoaded,
    getText,
  }
}
