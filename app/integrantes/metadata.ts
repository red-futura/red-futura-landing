import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Integrantes",
  description: "Conoce a los más de 250 puntos de venta que forman parte de Red Futura en toda Argentina.",
  openGraph: {
    title: "Integrantes de Red Futura",
    description: "Más de 250 puntos de venta en cada rincón del país.",
    images: [
      {
        url: "/argentina-map-pins.png",
        width: 1200,
        height: 630,
      },
    ],
  },
}
