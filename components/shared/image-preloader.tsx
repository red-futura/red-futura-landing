"use client"

import { useEffect } from "react"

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
      img.src = src
    })
  }, [])

  // Este componente no renderiza nada visible
  return null
}
