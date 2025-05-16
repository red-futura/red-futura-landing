"use client"

import { useEffect } from "react"
// Importar la nueva utilidad de procesamiento de imágenes
import { processImageUrl } from "@/utils/image-helpers"

// Lista de imágenes críticas que deben precargarse
const criticalImages = [
  "/contemplative-artist.png",
  "/confident-city-leader.png",
  "/confident-executive.png",
  "/confident-executive-meeting.png",
  "/confident-entrepreneur.png",
  "/diverse-sales-team.png",
  "/logo.png",
]

export default function ImagePreloader() {
  useEffect(() => {
    // Precargar imágenes críticas
    criticalImages.forEach((src) => {
      const img = new Image()
      img.src = processImageUrl(src, "Preloaded Image")
      img.crossOrigin = "anonymous" // Añadir esto para evitar problemas CORS
    })
  }, [])

  // Este componente no renderiza nada visible
  return null
}
