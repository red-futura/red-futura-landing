import type React from "react"

interface ValueCardProps {
  title: string
  subtitle: string
  icon: React.ReactNode
  smallScreen?: boolean
}

export default function ValueCard({ title, subtitle, icon, smallScreen = false }: ValueCardProps) {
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
