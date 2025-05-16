"use client"

import { useState, useEffect, useRef } from "react"
import OptimizedImage from "./optimized-image"

interface LazyImageProps {
  src: string
  alt: string
  width?: number
  height?: number
  fill?: boolean
  className?: string
  containerClassName?: string
  quality?: number
  sizes?: string
}

export default function LazyImage({
  src,
  alt,
  width,
  height,
  fill = false,
  className = "",
  containerClassName = "",
  quality = 75,
  sizes = "100vw",
}: LazyImageProps) {
  const [isVisible, setIsVisible] = useState(false)
  const imgRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            observer.disconnect()
          }
        })
      },
      {
        rootMargin: "200px", // Cargar la imagen cuando esté a 200px de entrar en la pantalla
        threshold: 0.01,
      },
    )

    if (imgRef.current) {
      observer.observe(imgRef.current)
    }

    return () => {
      observer.disconnect()
    }
  }, [])

  // No procesamos la URL aquí, dejamos que OptimizedImage lo haga
  return (
    <div ref={imgRef} className={`relative ${containerClassName}`}>
      {isVisible ? (
        <OptimizedImage
          src={src}
          alt={alt}
          width={width}
          height={height}
          fill={fill}
          className={className}
          quality={quality}
          sizes={sizes}
        />
      ) : (
        <div
          className={`bg-gray-200 ${className}`}
          style={{
            width: width ? `${width}px` : "100%",
            height: height ? `${height}px` : "100%",
            position: fill ? "absolute" : "relative",
            inset: fill ? 0 : undefined,
          }}
        >
          <div className="absolute inset-0 flex items-center justify-center text-gray-400">{alt.charAt(0)}</div>
        </div>
      )}
    </div>
  )
}
