import type React from "react"

interface ValueCardProps {
  title: string
  subtitle: string
  icon: React.ReactNode
  smallScreen?: boolean
  compact?: boolean
}

export default function ValueCard({ title, subtitle, icon, smallScreen = false, compact = false }: ValueCardProps) {
  // Modo compacto para mobile con iconos en grid
  if (compact) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-2 w-full min-h-[70px] flex flex-col items-center justify-center text-center">
        {/* Icono arriba y centrado */}
        <div className="mb-1 flex-shrink-0">{icon}</div>
        {/* Texto abajo, más pequeño y centrado */}
        <h3 className="text-redfutura-blue font-bold text-[9px] leading-tight">{title}</h3>
      </div>
    )
  }

  // Modo normal (desktop y mobile no compacto)
  return (
    <div
      className={`bg-white rounded-xl shadow-md mb-2 flex items-center justify-between w-full ${
        smallScreen ? "p-1.5 max-w-[180px]" : "p-3 max-w-[250px]"
      }`}
    >
      <div>
        <h3 className={`text-redfutura-blue font-bold ${smallScreen ? "text-xs" : "text-base"}`}>{title}</h3>
        <p className={`text-gray-600 ${smallScreen ? "text-[10px]" : "text-xs"}`}>{subtitle}</p>
      </div>
      <div className="ml-2 flex-shrink-0">{icon}</div>
    </div>
  )
}
