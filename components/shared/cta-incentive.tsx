import type React from "react"
import { FlameIcon as Fire, TrendingUp, Factory, Handshake, Star, DollarSign } from "lucide-react"

type IconType = "fire" | "trending-up" | "factory" | "handshake" | "star" | "dollar"
type ColorType = "green" | "blue" | "orange" | "red"
type PositionType = "top-right" | "top-left" | "bottom-right" | "bottom-left"

interface CTAIncentiveProps {
  text: string
  icon?: IconType
  color?: ColorType
  position?: PositionType
}

export const CTAIncentive: React.FC<CTAIncentiveProps> = ({
  text,
  icon = "fire",
  color = "green",
  position = "top-right",
}) => {
  // Mapeo de iconos
  const iconMap = {
    fire: <Fire className="w-3 h-3" />,
    "trending-up": <TrendingUp className="w-3 h-3" />,
    factory: <Factory className="w-3 h-3" />,
    handshake: <Handshake className="w-3 h-3" />,
    star: <Star className="w-3 h-3" />,
    dollar: <DollarSign className="w-3 h-3" />,
  }

  // Mapeo de colores
  const colorMap = {
    green: "bg-green-500 text-white",
    blue: "bg-blue-500 text-white",
    orange: "bg-orange-500 text-white",
    red: "bg-red-500 text-white",
  }

  // Mapeo de posiciones
  const positionMap = {
    "top-right": "top-0 right-0 transform translate-x-1/3 -translate-y-1/3",
    "top-left": "top-0 left-0 transform -translate-x-1/3 -translate-y-1/3",
    "bottom-right": "bottom-0 right-0 transform translate-x-1/3 translate-y-1/3",
    "bottom-left": "bottom-0 left-0 transform -translate-x-1/3 translate-y-1/3",
  }

  return (
    <div className={`absolute ${positionMap[position]} z-10`}>
      <div
        className={`flex items-center gap-1 px-2 py-1 text-xs font-bold ${colorMap[color]} rounded-full shadow-md !rounded-full`}
      >
        {iconMap[icon]}
        {text}
      </div>
    </div>
  )
}
