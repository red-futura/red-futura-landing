"use client"

import { useState, useEffect } from "react"
import { getComerciosCount, getComerciosCountSync } from "@/services/location-service"

export function useComerciosCount() {
  const [count, setCount] = useState<number>(getComerciosCountSync()) // Empezar con fallback
  const [isLoading, setIsLoading] = useState(true)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    let mounted = true

    const loadCount = async () => {
      try {
        setIsLoading(true)
        const realCount = await getComerciosCount()

        if (mounted) {
          // Redondear hacia abajo a la decena más cercana
          const roundedCount = Math.floor(realCount / 10) * 10
          setCount(roundedCount)
          setIsLoaded(true)
        }
      } catch (error) {
        console.error("Error loading comercios count:", error)
        if (mounted) {
          // En caso de error, mantener el fallback
          setCount(160)
          setIsLoaded(true)
        }
      } finally {
        if (mounted) {
          setIsLoading(false)
        }
      }
    }

    loadCount()

    return () => {
      mounted = false
    }
  }, [])

  return {
    count,
    isLoading,
    isLoaded,
    // Función helper para generar texto
    getText: (template: string) => template.replace("{count}", count.toString()),
  }
}
