"use client"

import { useState } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"

interface OptimizedImageProps {
  src: string
  alt: string
  width?: number
  height?: number
  fill?: boolean
  className?: string
  containerClassName?: string
  priority?: boolean
  quality?: number
  sizes?: string
  placeholder?: string
  blurDataURL?: string
  onLoad?: () => void
}

export default function OptimizedImage({
  src,
  alt,
  width,
  height,
  fill = false,
  className = "",
  containerClassName = "",
  priority = false,
  quality = 85,
  sizes = "100vw",
  placeholder = "empty",
  blurDataURL,
  onLoad,
}: OptimizedImageProps) {
  const [isLoaded, setIsLoaded] = useState(false)
  const [error, setError] = useState(false)

  // Generar iniciales para el placeholder
  const initials = alt
    .split(" ")
    .map((word) => word[0])
    .join("")
    .substring(0, 2)
    .toUpperCase()

  // Procesar la URL de la imagen
  let imageSrc = src

  // Si es una URL externa que contiene v0.blob.com, reemplazarla con un placeholder
  if (src.includes("v0.blob.com")) {
    imageSrc = `/placeholder.svg?height=${height || 300}&width=${width || 300}&query=${encodeURIComponent(alt)}`
  }
  // Si no es una URL absoluta (http/https) ni comienza con /, añadir /
  else if (!src.startsWith("http") && !src.startsWith("/")) {
    imageSrc = `/${src}`
  }

  const handleImageLoad = () => {
    setIsLoaded(true)
    if (onLoad) onLoad()
  }

  const handleImageError = () => {
    console.error(`Error al cargar imagen: ${src}`)
    setError(true)
  }

  // Determinar la imagen de respaldo en caso de error
  const fallbackImage = `/placeholder.svg?height=${height || 300}&width=${width || 300}&query=${encodeURIComponent(alt)}`

  return (
    <div className={cn("relative overflow-hidden", containerClassName)}>
      {/* Placeholder mientras carga */}
      <div
        className={cn(
          "absolute inset-0 flex items-center justify-center bg-gray-200 transition-opacity duration-300",
          isLoaded && !error ? "opacity-0" : "opacity-100",
        )}
      >
        <span className="text-gray-500 font-medium">{initials}</span>
      </div>

      {/* Imagen real */}
      <Image
        src={error ? fallbackImage : imageSrc}
        alt={alt}
        width={width}
        height={height}
        fill={fill}
        className={cn("transition-opacity duration-500", isLoaded && !error ? "opacity-100" : "opacity-0", className)}
        priority={priority}
        quality={quality}
        sizes={sizes}
        placeholder={placeholder}
        blurDataURL={blurDataURL}
        onLoad={handleImageLoad}
        onError={handleImageError}
        loading={priority ? "eager" : "lazy"}
        unoptimized={true} // Importante para exportaciones estáticas
      />
    </div>
  )
}
