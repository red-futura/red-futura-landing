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
        smallScreen ? "p-2 max-w-[200px]" : "p-3 max-w-[250px]"
      }`}
    >
      <div>
        <h3 className={`text-redfutura-blue font-bold ${smallScreen ? "text-sm" : "text-base"}`}>{title}</h3>
        <p className={`text-gray-600 ${smallScreen ? "text-xs" : "text-xs"}`}>{subtitle}</p>
      </div>
      <div className="ml-2 flex-shrink-0">{icon}</div>
    </div>
  )
}
