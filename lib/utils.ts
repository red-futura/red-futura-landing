import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Genera un hash simple para una cadena
 * @param str Cadena a hashear
 * @returns Hash como string
 */
export function simpleHash(str: string): string {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i)
    hash = (hash << 5) - hash + char
    hash = hash & hash // Convertir a entero de 32 bits
  }
  return Math.abs(hash).toString(16).substring(0, 8)
}

/**
 * Genera un color aleatorio pero determinista basado en una cadena
 * @param str Cadena de entrada
 * @returns Color en formato hexadecimal
 */
export function stringToColor(str: string): string {
  const hash = simpleHash(str)
  return `#${hash.substring(0, 6)}`
}

/**
 * Determina si un color es claro u oscuro
 * @param hexColor Color en formato hexadecimal
 * @returns true si el color es claro, false si es oscuro
 */
export function isLightColor(hexColor: string): boolean {
  // Convertir hex a RGB
  const r = Number.parseInt(hexColor.slice(1, 3), 16)
  const g = Number.parseInt(hexColor.slice(3, 5), 16)
  const b = Number.parseInt(hexColor.slice(5, 7), 16)

  // Calcular luminosidad
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255

  return luminance > 0.5
}

/**
 * Genera un color de texto contrastante basado en el color de fondo
 * @param backgroundColor Color de fondo en formato hexadecimal
 * @returns Color de texto en formato hexadecimal
 */
export function getContrastColor(backgroundColor: string): string {
  return isLightColor(backgroundColor) ? "#000000" : "#ffffff"
}
