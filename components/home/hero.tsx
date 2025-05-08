"use client"

import Image from "next/image"
import { useContactModal } from "@/contexts/contact-modal-context"
import ValueCard from "@/components/shared/value-card"
import { Ship, DollarSign, Globe, Users } from "lucide-react"
import { useRef, useEffect, useState } from "react"

export default function Hero() {
  const { openModal } = useContactModal()
  const ctaRef = useRef<HTMLAnchorElement>(null)
  const [isSmallScreen, setIsSmallScreen] = useState<boolean>(false)

  const handleContactClick = (e) => {
    e.preventDefault()
    openModal()
  }

  // Dividir el texto en dos líneas más equilibradas
  const line1 = "Agenda una llamada con nosotros"
  const line2 = "sin compromiso y te contamos todo"

  // Efecto para detectar tamaño de pantalla y medir el ancho del CTA
  useEffect(() => {
    const handleResize = () => {
      const smallScreen = window.innerWidth < 640
      setIsSmallScreen(smallScreen)
    }

    // Ejecutar inicialmente
    handleResize()

    // Añadir listener
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  return (
    <section id="top" className="relative bg-redfutura-blue h-[90vh] min-h-[600px] max-h-[900px]">
      <div className="absolute inset-0 z-0">
        <Image
          src="/electronics-store-blurred.jpeg"
          alt="Tienda de electrónica"
          fill
          priority={true}
          quality={80}
          sizes="100vw"
          className="object-cover"
          placeholder="blur"
          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAoHBwkHBgoJCAkLCwoMDxkQDw4ODx4WFxIZJCAmJSMgIyIoLTkwKCo2KyIjMkQyNjs9QEBAJjBGS0U+Sjk/QD3/2wBDAQsLCw8NDx0QEB09KSMpPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT3/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAb/xAAhEAACAQIGAwAAAAAAAAAAAAABAgMABAUGERIhMUFRcf/EABQBAQAAAAAAAAAAAAAAAAAAAAD/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCZTWxuJbK3ubSSG4hkGUkTtWU9QQeRQUADP//Z"
        />
      </div>
      <div className="absolute inset-0 bg-redfutura-blue bg-opacity-75 z-10"></div>
      <div className="content-container relative z-20 h-full flex flex-col justify-center">
        <div className="flex flex-col md:flex-row items-start justify-between">
          <div className={`max-w-2xl ${isSmallScreen ? "mb-4" : ""}`}>
            {/* Título principal con tamaño reducido en pantallas pequeñas */}
            <h1 className={`hero-title mb-4 md:mb-6 leading-tight ${isSmallScreen ? "text-3xl" : ""}`}>
              Potenciá tu negocio con la red de compras de mayor crecimiento en Argentina
            </h1>

            {/* Subtítulo con tamaño reducido en pantallas pequeñas */}
            <p className={`hero-subtitle ${isSmallScreen ? "text-sm mb-4" : ""}`}>
              Red Futura conecta a más de 140 comercios con los principales proveedores de muebles, electronica, y
              artículos para el hogar!
            </p>

            {/* Botón CTA alineado a la izquierda */}
            <div className="mt-4 md:mt-8 flex flex-col items-start">
              <div className="flex flex-col items-center w-auto">
                <a
                  ref={ctaRef}
                  href="#"
                  onClick={handleContactClick}
                  className={`w-full bg-gradient-to-r from-redfutura-red to-redfutura-red-bright hover:from-redfutura-red-dark hover:to-redfutura-red text-white font-medium !rounded-md shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 text-center ${
                    isSmallScreen ? "py-2 px-6 text-sm" : "py-3 px-8"
                  }`}
                >
                  Te explicamos como
                </a>

                {/* Texto debajo del CTA con exactamente el mismo ancho */}
                <div className="w-full mt-2">
                  <p className="text-white opacity-80 text-xs leading-tight text-center">
                    {line1}
                    <br />
                    {line2}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Cartelitos de valor - tamaño reducido en pantallas pequeñas */}
          <div className="w-full flex flex-col items-end mt-8 md:mt-0 md:ml-8 md:w-auto md:self-start">
            <ValueCard
              title="Importación Directa"
              subtitle="+Margen!"
              icon={<Ship className={`text-redfutura-red ${isSmallScreen ? "h-6 w-6" : "h-8 w-8"}`} />}
              smallScreen={isSmallScreen}
            />
            <ValueCard
              title="Compras Grupales"
              subtitle="+Margen"
              icon={<Users className={`text-green-500 ${isSmallScreen ? "h-6 w-6" : "h-8 w-8"}`} />}
              smallScreen={isSmallScreen}
            />
            <ValueCard
              title="Aperturas de cuenta"
              subtitle="+Financiacion"
              icon={<DollarSign className={`text-yellow-500 ${isSmallScreen ? "h-6 w-6" : "h-8 w-8"}`} />}
              smallScreen={isSmallScreen}
            />
            <ValueCard
              title="Gestion de redes"
              subtitle="+Clientes"
              icon={<Globe className={`text-blue-400 ${isSmallScreen ? "h-6 w-6" : "h-8 w-8"}`} />}
              smallScreen={isSmallScreen}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
