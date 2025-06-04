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
  const [showCards, setShowCards] = useState(false)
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

    // 3. CTA + disclaimer (después del subtítulo)
    const ctaTimer = setTimeout(() => {
      setShowCTA(true)
    }, 650)

    if (isSmallScreen) {
      // 4. Para small screen: todos los cartelitos juntos después del CTA
      const cardsTimer = setTimeout(() => {
        setShowCards(true)
      }, 900)

      return () => {
        clearTimeout(titleTimer)
        clearTimeout(subtitleTimer)
        clearTimeout(ctaTimer)
        clearTimeout(cardsTimer)
      }
    } else {
      // 4. Para desktop: cartelitos en secuencia individual
      const card1Timer = setTimeout(() => {
        setShowCard1(true)
      }, 800)

      const card2Timer = setTimeout(() => {
        setShowCard2(true)
      }, 930)

      const card3Timer = setTimeout(() => {
        setShowCard3(true)
      }, 1060)

      const card4Timer = setTimeout(() => {
        setShowCard4(true)
      }, 1190)

      return () => {
        clearTimeout(titleTimer)
        clearTimeout(subtitleTimer)
        clearTimeout(ctaTimer)
        clearTimeout(card1Timer)
        clearTimeout(card2Timer)
        clearTimeout(card3Timer)
        clearTimeout(card4Timer)
      }
    }
  }, [isSmallScreen])

  // Texto único para todas las pantallas - ACTUALIZADO
  const titleText = "Somos una Red de Compras de electrónica, muebles y artículos para el hogar"
  const subtitleText =
    "Mas de 110 comercios ya son parte, facilitando su acceso a proveedores, tanto nacionales como internacionales"

  return (
    <section
      id="top"
      className="relative bg-redfutura-blue h-[80vh] sm:h-[90vh] min-h-[550px] sm:min-h-[600px] max-h-[800px] sm:max-h-[900px] overflow-hidden"
    >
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
        {/* VERSIÓN DESKTOP */}
        <div className={`${isSmallScreen ? "hidden" : "flex flex-col md:flex-row items-start justify-between"}`}>
          <div className="max-w-2xl">
            {/* Título principal con animación de slide up - AGRANDADO PARA BIG SCREEN */}
            <h1
              className={`hero-title mb-6 text-3xl md:text-4xl lg:text-5xl leading-tight transition-all duration-400 ease-out transform ${
                showTitle ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ willChange: "transform, opacity" }}
            >
              {titleText}
            </h1>

            {/* Subtítulo con animación de slide up - AGRANDADO PARA BIG SCREEN */}
            <p
              className={`hero-subtitle text-base md:text-lg lg:text-xl leading-snug mb-8 transition-all duration-400 ease-out transform ${
                showSubtitle ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ willChange: "transform, opacity" }}
            >
              {subtitleText}
            </p>

            {/* Botón CTA con animación de slide up */}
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
                  className="w-full bg-redfutura-red hover:bg-redfutura-red-dark text-white font-medium !rounded-md shadow-sm hover:shadow-lg transition-all duration-300 text-center py-3 px-8 text-lg"
                >
                  Te explicamos como
                </a>

                {/* Texto debajo del CTA */}
                <div className="w-full mt-3">
                  <p className="text-white opacity-80 text-sm leading-tight text-center">
                    {line1}
                    <br />
                    {line2}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Cartelitos de valor con animación secuencial */}
          <div className="flex flex-col items-end mt-8 md:mt-0 md:ml-8 md:w-auto md:self-start">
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
                icon={<Ship className="text-redfutura-red h-8 w-8" />}
                smallScreen={false}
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
                icon={<Users className="text-green-500 h-8 w-8" />}
                smallScreen={false}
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
                icon={<DollarSign className="text-yellow-500 h-8 w-8" />}
                smallScreen={false}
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
                icon={<Globe className="text-blue-400 h-8 w-8" />}
                smallScreen={false}
              />
            </div>
          </div>
        </div>

        {/* VERSIÓN MOBILE - REDISEÑADA CON ICONOS DEBAJO - ALTURA REDUCIDA */}
        <div
          className={`${
            isSmallScreen ? "flex flex-col items-center justify-between text-center h-full py-10" : "hidden"
          }`}
        >
          <div className="flex flex-col items-center">
            {/* Título principal con animación de slide up */}
            <h1
              className={`hero-title text-center text-2xl leading-tight tracking-tight mb-6 transition-all duration-400 ease-out transform ${
                showTitle ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ willChange: "transform, opacity" }}
            >
              {titleText}
            </h1>

            {/* Subtítulo con animación de slide up */}
            <p
              className={`hero-subtitle text-center text-sm leading-tight font-medium mb-10 transition-all duration-400 ease-out transform ${
                showSubtitle ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ willChange: "transform, opacity" }}
            >
              {subtitleText}
            </p>

            {/* Botón CTA + disclaimer con animación de slide up - JUNTOS */}
            <div
              className={`w-full px-6 mb-10 transition-all duration-400 ease-out transform ${
                showCTA ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ willChange: "transform, opacity" }}
            >
              <a
                ref={ctaRef}
                href="#"
                onClick={handleContactClick}
                className="w-full block bg-redfutura-red hover:bg-redfutura-red-dark text-white font-medium !rounded-md shadow-md hover:shadow-lg transition-all duration-300 text-center py-4 px-6 text-lg mb-3"
              >
                Te explicamos como
              </a>

              {/* Texto "agenda una llamada" - PARTE DEL MISMO BLOQUE */}
              <p className="text-white opacity-80 text-xs leading-tight text-center">
                {line1}
                <br />
                {line2}
              </p>
            </div>
          </div>

          {/* 4 iconos en fila - APARECEN DESPUÉS */}
          <div
            className={`w-full px-4 transition-all duration-400 ease-out transform ${
              showCards ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
            style={{ willChange: "transform, opacity" }}
          >
            <div className="grid grid-cols-4 gap-2">
              {/* Importación Directa */}
              <div className="flex flex-col items-center">
                <ValueCard
                  title="Importación Directa"
                  subtitle=""
                  icon={<Ship className="text-redfutura-red h-6 w-6" />}
                  smallScreen={true}
                  compact={true}
                />
              </div>

              {/* Compras Grupales */}
              <div className="flex flex-col items-center">
                <ValueCard
                  title="Compras Grupales"
                  subtitle=""
                  icon={<Users className="text-green-500 h-6 w-6" />}
                  smallScreen={true}
                  compact={true}
                />
              </div>

              {/* Aperturas de cuenta */}
              <div className="flex flex-col items-center">
                <ValueCard
                  title="Aperturas de cuenta"
                  subtitle=""
                  icon={<DollarSign className="text-yellow-500 h-6 w-6" />}
                  smallScreen={true}
                  compact={true}
                />
              </div>

              {/* Gestión de redes */}
              <div className="flex flex-col items-center">
                <ValueCard
                  title="Gestion de redes"
                  subtitle=""
                  icon={<Globe className="text-blue-400 h-6 w-6" />}
                  smallScreen={true}
                  compact={true}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
