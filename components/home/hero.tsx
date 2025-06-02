"use client"

import Image from "next/image"
import { useContactModal } from "@/contexts/contact-modal-context"
import ValueCard from "@/components/shared/value-card"
import { Ship, DollarSign, Globe, Users } from "lucide-react"
import { useRef, useEffect, useState } from "react"
import { useAnalytics } from "@/hooks/use-analytics"

export default function Hero() {
  const { openModal } = useContactModal()
  const ctaRef = useRef<HTMLAnchorElement>(null)
  const [isSmallScreen, setIsSmallScreen] = useState<boolean>(false)
  const [isVerySmallScreen, setIsVerySmallScreen] = useState<boolean>(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const [showTitle, setShowTitle] = useState(false)
  const [showSubtitle, setShowSubtitle] = useState(false)
  const [showCTA, setShowCTA] = useState(false)
  const [showCard1, setShowCard1] = useState(false)
  const [showCard2, setShowCard2] = useState(false)
  const [showCard3, setShowCard3] = useState(false)
  const [showCard4, setShowCard4] = useState(false)

  const { trackCTAClick } = useAnalytics()

  const handleContactClick = (e) => {
    e.preventDefault()
    trackCTAClick("hero_main", "hero_section")
    openModal()
  }

  // Dividir el texto en dos líneas más equilibradas
  const line1 = "Agenda una llamada con nosotros"
  const line2 = "sin compromiso y te contamos todo"

  // Efecto para detectar tamaño de pantalla y medir el ancho del CTA
  useEffect(() => {
    const handleResize = () => {
      const smallScreen = window.innerWidth < 640
      const verySmallScreen = window.innerWidth < 360
      setIsSmallScreen(smallScreen)
      setIsVerySmallScreen(verySmallScreen)
    }

    // Ejecutar inicialmente
    handleResize()

    // Añadir listener
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  // Secuencia de animación controlada y fluida
  useEffect(() => {
    // Primero activamos la carga de la imagen de fondo
    setIsLoaded(true)

    // Secuencia de animación clara y ordenada
    // 1. Título
    const titleTimer = setTimeout(() => {
      setShowTitle(true)
    }, 150)

    // 2. Subtítulo (después del título)
    const subtitleTimer = setTimeout(() => {
      setShowSubtitle(true)
    }, 400)

    // 3. CTA (después del subtítulo)
    const ctaTimer = setTimeout(() => {
      setShowCTA(true)
    }, 600)

    // 4. Cartelitos en secuencia (después del CTA) - 30% más espaciados entre sí
    const card1Timer = setTimeout(() => {
      setShowCard1(true)
    }, 800) // Mantenemos el inicio del primer cartelito

    const card2Timer = setTimeout(() => {
      setShowCard2(true)
    }, 930) // Aumentado de 900ms a 930ms (130ms después del primero)

    const card3Timer = setTimeout(() => {
      setShowCard3(true)
    }, 1060) // Aumentado de 1000ms a 1060ms (130ms después del segundo)

    const card4Timer = setTimeout(() => {
      setShowCard4(true)
    }, 1190) // Aumentado de 1100ms a 1190ms (130ms después del tercero)

    return () => {
      clearTimeout(titleTimer)
      clearTimeout(subtitleTimer)
      clearTimeout(ctaTimer)
      clearTimeout(card1Timer)
      clearTimeout(card2Timer)
      clearTimeout(card3Timer)
      clearTimeout(card4Timer)
    }
  }, [])

  // Versiones más cortas de los textos para pantallas muy pequeñas
  const titleText = isVerySmallScreen
    ? "Potenciá tu negocio con la red de compras líder"
    : "Potenciá tu negocio con la red de compras de mayor crecimiento en Argentina"

  const subtitleText = isVerySmallScreen
    ? "Red Futura conecta a más de 140 comercios con los principales proveedores!"
    : "Red Futura conecta a más de 140 comercios con los principales proveedores de muebles, electronica, y artículos para el hogar!"

  return (
    <section id="top" className="relative bg-redfutura-blue h-[90vh] min-h-[600px] max-h-[900px] overflow-hidden">
      {/* Fondo con animación de fade in */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/electronics-store-blurred.jpeg"
          alt="Tienda de electrónica"
          fill
          priority={true}
          quality={80}
          sizes="100vw"
          className={`object-cover transition-opacity duration-1000 ease-in-out ${isLoaded ? "opacity-100" : "opacity-0"}`}
          placeholder="blur"
          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAoHBwkHBgoJCAkLCwoMDxkQDw4ODx4WFxIZJCAmJSMgIyIoLTkwKCo2KyIjMkQyNjs9QEBAJjBGS0U+Sjk/QD3/2wBDAQsLCw8NDx0QEB09KSMpPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT3/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAb/xAAhEAACAQIGAwAAAAAAAAAAAAABAgMABAUGERIhMUFRcf/EABQBAQAAAAAAAAAAAAAAAAAAAAD/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCZTWxuJbK3ubSSG4hkGUkTtWU9QQeRQUADP//Z"
          unoptimized={true}
        />
      </div>

      {/* Overlay con animación de fade in */}
      <div
        className={`absolute inset-0 bg-redfutura-blue bg-opacity-75 z-10 transition-opacity duration-1000 ease-in-out ${isLoaded ? "opacity-100" : "opacity-0"}`}
      ></div>

      <div className="content-container relative z-20 h-full flex flex-col justify-center">
        <div className="flex flex-col md:flex-row items-start justify-between">
          <div className={`max-w-2xl ${isSmallScreen ? "mb-4 max-w-[95%]" : ""}`}>
            {/* Título principal con animación de slide up - REDUCIDO EN SMALL SCREEN */}
            <h1
              className={`hero-title mb-4 md:mb-6 leading-tight ${
                isSmallScreen ? "text-2xl leading-7 tracking-tight" : ""
              } transition-all duration-400 ease-out transform ${
                showTitle ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ willChange: "transform, opacity" }}
            >
              {titleText}
            </h1>

            {/* Subtítulo con animación de slide up - AUMENTADO EN SMALL SCREEN */}
            <p
              className={`hero-subtitle ${
                isSmallScreen ? "text-base mb-4 font-medium leading-5" : ""
              } transition-all duration-400 ease-out transform ${
                showSubtitle ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ willChange: "transform, opacity" }}
            >
              {subtitleText}
            </p>

            {/* Botón CTA con animación de slide up - AUMENTADO EN SMALL SCREEN */}
            <div
              className={`mt-4 md:mt-8 flex flex-col items-start transition-all duration-400 ease-out transform ${
                showCTA ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ willChange: "transform, opacity" }}
            >
              <div className="flex flex-col items-center w-auto">
                <a
                  ref={ctaRef}
                  href="#"
                  onClick={handleContactClick}
                  className={`w-full bg-redfutura-red hover:bg-redfutura-red-dark text-white font-medium !rounded-md shadow-sm hover:shadow-lg transition-all duration-300 text-center ${
                    isSmallScreen ? "py-3 px-6 text-base" : "py-3 px-8"
                  }`}
                >
                  Te explicamos como
                </a>

                {/* Texto debajo del CTA con exactamente el mismo ancho */}
                <div className="w-full mt-2">
                  <p
                    className={`text-white opacity-80 ${isSmallScreen ? "text-sm" : "text-xs"} leading-tight text-center`}
                  >
                    {line1}
                    <br />
                    {line2}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Cartelitos de valor con animación secuencial desde el costado */}
          <div className="w-full flex flex-col items-end mt-8 md:mt-0 md:ml-8 md:w-auto md:self-start">
            {/* Primer cartelito - Importación Directa */}
            <div
              className={`transform transition-all duration-300 ease-out ${
                showCard1 ? "opacity-100 translate-x-0" : "opacity-0 translate-x-6"
              }`}
              style={{ willChange: "transform, opacity" }}
            >
              <ValueCard
                title="Importación Directa"
                subtitle="+Margen!"
                icon={<Ship className={`text-redfutura-red ${isSmallScreen ? "h-5 w-5" : "h-8 w-8"}`} />}
                smallScreen={isSmallScreen}
              />
            </div>

            {/* Segundo cartelito - Compras Grupales */}
            <div
              className={`transform transition-all duration-300 ease-out ${
                showCard2 ? "opacity-100 translate-x-0" : "opacity-0 translate-x-6"
              }`}
              style={{ willChange: "transform, opacity" }}
            >
              <ValueCard
                title="Compras Grupales"
                subtitle="+Margen"
                icon={<Users className={`text-green-500 ${isSmallScreen ? "h-5 w-5" : "h-8 w-8"}`} />}
                smallScreen={isSmallScreen}
              />
            </div>

            {/* Tercer cartelito - Aperturas de cuenta */}
            <div
              className={`transform transition-all duration-300 ease-out ${
                showCard3 ? "opacity-100 translate-x-0" : "opacity-0 translate-x-6"
              }`}
              style={{ willChange: "transform, opacity" }}
            >
              <ValueCard
                title="Aperturas de cuenta"
                subtitle="+Financiacion"
                icon={<DollarSign className={`text-yellow-500 ${isSmallScreen ? "h-5 w-5" : "h-8 w-8"}`} />}
                smallScreen={isSmallScreen}
              />
            </div>

            {/* Cuarto cartelito - Gestión de redes */}
            <div
              className={`transform transition-all duration-300 ease-out ${
                showCard4 ? "opacity-100 translate-x-0" : "opacity-0 translate-x-6"
              }`}
              style={{ willChange: "transform, opacity" }}
            >
              <ValueCard
                title="Gestion de redes"
                subtitle="+Clientes"
                icon={<Globe className={`text-blue-400 ${isSmallScreen ? "h-5 w-5" : "h-8 w-8"}`} />}
                smallScreen={isSmallScreen}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
