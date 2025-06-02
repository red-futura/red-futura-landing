import type React from "react"
import type { Metadata } from "next"
import ClientLayout from "./clientLayout"

export const metadata: Metadata = {
  title: "Red Futura - Red de Compras para Comercios de Artículos para el Hogar",
  description:
    "Red Futura es una red de compras que une a más de 140 comercios de artículos para el hogar en Argentina, ofreciendo mejores precios y condiciones comerciales.",
  keywords:
    "red de compras, artículos para el hogar, electrodomésticos, muebles, tecnología, mayorista, proveedores, Argentina",
    generator: 'v0.dev'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <ClientLayout children={children} />
}


import './globals.css'