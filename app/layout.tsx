import type React from "react"
import type { Metadata } from "next"
import ClientLayout from "./client-layout"
import GoogleAnalytics from "@/services/google-analytics"
import { Suspense } from "react"

export const metadata: Metadata = {
  title: "Red Futura | Grupo de Compras | Argentina",
  description:
    "Red Futura es un grupo de compras de comercio de electrónica, muebles y artículos para el hogar que une a más de 140 comercios en Argentina, ofreciendo mejores precios y condiciones comerciales.",
  keywords:
    "red de compras, grupo de compras, artículos para el hogar, electrodomésticos, muebles, tecnología, mayorista, proveedores, Argentina",
  generator: "v0.dev",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <GoogleAnalytics />
      <Suspense>
        <ClientLayout children={children} />
      </Suspense>
    </>
  )
}


import './globals.css'