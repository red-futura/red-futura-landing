"use client"

import type React from "react"

interface ColorSampleProps {
  name: string
  color: string
  textColor?: string
}

const ColorSample: React.FC<ColorSampleProps> = ({ name, color, textColor = "text-white" }) => {
  return (
    <div className="flex flex-col mb-4">
      <div
        className={`h-20 rounded-md shadow-md flex items-center justify-center ${textColor}`}
        style={{ backgroundColor: color }}
      >
        <span className="font-medium">{name}</span>
      </div>
      <div className="mt-2 text-center text-sm">
        <code>{color}</code>
      </div>
    </div>
  )
}

export default function ColorPalette() {
  // Colores principales
  const primaryColors = [
    { name: "Blue", color: "#0A2A3F", variable: "redfutura-blue" },
    { name: "Red", color: "#C92A2A", variable: "redfutura-red" },
    { name: "Pearl", color: "#F4EDED", variable: "redfutura-pearl", textColor: "text-gray-800" },
    { name: "Black", color: "#000000", variable: "redfutura-black" },
    { name: "Gray", color: "#575756", variable: "redfutura-gray" },
  ]

  // Variaciones de azul
  const blueVariations = [
    { name: "Blue Dark", color: "#0B2B3F", variable: "redfutura-blue-dark" },
    { name: "Blue Light", color: "#4B6F8F", variable: "redfutura-blue-light" },
    { name: "Blue Bright", color: "#1687E2", variable: "redfutura-blue-bright" },
  ]

  // Variaciones de rojo
  const redVariations = [
    { name: "Red Dark", color: "#8B1E1E", variable: "redfutura-red-dark" },
    { name: "Red Bright", color: "#FF3B3F", variable: "redfutura-red-bright" },
  ]

  // Colores adicionales
  const additionalColors = [
    { name: "Orange Dark", color: "#B5531B", variable: "redfutura-orange-dark" },
    { name: "Orange Light", color: "#FFCBA4", variable: "redfutura-orange-light", textColor: "text-gray-800" },
    { name: "Orange Bright", color: "#FF7F00", variable: "redfutura-orange-bright" },
    { name: "Purple Dark", color: "#5A2A82", variable: "redfutura-purple-dark" },
    { name: "Purple Light", color: "#C6A3D8", variable: "redfutura-purple-light", textColor: "text-gray-800" },
    { name: "Purple Bright", color: "#A259FF", variable: "redfutura-purple-bright" },
    { name: "Green Dark", color: "#287255", variable: "redfutura-green-dark" },
    { name: "Green Light", color: "#B8EAD8", variable: "redfutura-green-light", textColor: "text-gray-800" },
    { name: "Green Bright", color: "#27D07F", variable: "redfutura-green-bright" },
    { name: "Yellow Dark", color: "#C89C1D", variable: "redfutura-yellow-dark" },
    { name: "Yellow Light", color: "#FFF3CC", variable: "redfutura-yellow-light", textColor: "text-gray-800" },
    { name: "Yellow Bright", color: "#FFD700", variable: "redfutura-yellow-bright", textColor: "text-gray-800" },
  ]

  return (
    <div className="p-6 bg-white">
      <h2 className="text-2xl font-bold mb-6 text-redfutura-blue">Paleta de Colores Red Futura</h2>

      <h3 className="text-xl font-semibold mb-4 text-redfutura-blue">Colores Principales</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
        {primaryColors.map((color) => (
          <ColorSample key={color.variable} name={color.name} color={color.color} textColor={color.textColor} />
        ))}
      </div>

      <h3 className="text-xl font-semibold mb-4 text-redfutura-blue">Variaciones de Azul</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-8">
        {blueVariations.map((color) => (
          <ColorSample key={color.variable} name={color.name} color={color.color} textColor={color.textColor} />
        ))}
      </div>

      <h3 className="text-xl font-semibold mb-4 text-redfutura-blue">Variaciones de Rojo</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        {redVariations.map((color) => (
          <ColorSample key={color.variable} name={color.name} color={color.color} textColor={color.textColor} />
        ))}
      </div>

      <h3 className="text-xl font-semibold mb-4 text-redfutura-blue">Colores Adicionales</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {additionalColors.map((color) => (
          <ColorSample key={color.variable} name={color.name} color={color.color} textColor={color.textColor} />
        ))}
      </div>

      <div className="mt-8 p-4 bg-gray-100 rounded-md">
        <h3 className="text-lg font-semibold mb-2">Uso en Tailwind</h3>
        <p className="mb-2">Para usar estos colores en tu código:</p>
        <code className="block bg-gray-800 text-white p-3 rounded-md overflow-x-auto">
          {'<div className="bg-redfutura-blue text-redfutura-pearl">Contenido</div>'}
        </code>
      </div>

      <div className="mt-4 p-4 bg-gray-100 rounded-md">
        <h3 className="text-lg font-semibold mb-2">Uso en CSS</h3>
        <p className="mb-2">Para usar estos colores en CSS:</p>
        <code className="block bg-gray-800 text-white p-3 rounded-md overflow-x-auto">
          {".mi-clase {\n  color: var(--redfutura-blue);\n  background-color: var(--redfutura-pearl);\n}"}
        </code>
      </div>
    </div>
  )
}
