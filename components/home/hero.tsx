"use client"

import { useState, useEffect, useRef } from "react"
import { useContactModal } from "@/contexts/contact-modal-context"
import { trackCTAContactForm, trackHeroNavigation } from "@/services/events"
import Image from "next/image"
import ValueCard from "@/components/home/value-card"
import { Ship, DollarSign, Globe, Users } from "lucide-react"
import { useComerciosCount } from "@/hooks/use-comercios-count"

export default function Hero() {
  const { openModal } = useContactModal()
  const { count } = useComerciosCount()
  const [showContent, setShowContent] = useState(false)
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

  const handleContactClick = (e) => {
    e.preventDefault()
    trackCTAContactForm("home", "hero")
    openModal()
  }

  const handleProveedoresClick = (e) => {
    e.preventDefault()
    trackHeroNavigation("proveedores")
    window.location.href = "/proveedores"
  }

  const handleProductosClick = (e) => {
    e.preventDefault()
    trackHeroNavigation("productos")
    window.location.href = "/productos"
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

  // Texto único para todas las pantallas - ACTUALIZADO CON CONTEO DINÁMICO
  const titleText = "Somos una Red de Compras de electrónica, muebles y artículos para el hogar"
  const subtitleText = `Más de ${count} comercios ya son parte, facilitando su acceso a proveedores, tanto nacionales como internacionales`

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
                  Te explicamos cómo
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
                subtitle="+Financiación"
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
                title="Marketing digital"
                subtitle="+Clientes"
                icon={<Globe className="text-blue-400 h-8 w-8" />}
                smallScreen={false}
              />
            </div>
          </div>
        </div>

        {/* VERSIÓN MOBILE - LAYOUT OPTIMIZADO */}
        <div
          className={`${isSmallScreen ? "flex flex-col items-center justify-center text-center h-full px-4 py-6" : "hidden"}`}
        >
          {/* SECCIÓN 1: Título y Subtítulo */}
          <div className="flex flex-col items-center mb-6">
            <h1
              className={`hero-title text-center leading-tight tracking-tight mb-4 transition-all duration-400 ease-out transform ${
                showTitle ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{
                willChange: "transform, opacity",
                fontSize: "1.6rem",
                lineHeight: "1.1",
              }}
            >
              {titleText}
            </h1>

            <p
              className={`hero-subtitle text-center text-sm leading-snug font-medium transition-all duration-400 ease-out transform ${
                showSubtitle ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ willChange: "transform, opacity" }}
            >
              {subtitleText}
            </p>
          </div>

          {/* SECCIÓN 2: CTA Principal */}
          <div
            className={`w-full max-w-xs mx-auto mb-4 transition-all duration-400 ease-out transform ${
              showCTA ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
            style={{ willChange: "transform, opacity" }}
          >
            <a
              ref={ctaRef}
              href="#"
              onClick={handleContactClick}
              className="w-full block bg-redfutura-red hover:bg-redfutura-red-dark text-white font-bold !rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 text-center py-4 px-6 text-lg"
            >
              Te explicamos cómo
            </a>
          </div>

          {/* SECCIÓN 3: CTAs Secundarios - 80% del alto del principal */}
          <div
            className={`w-full max-w-sm mx-auto mb-4 transition-all duration-400 ease-out transform ${
              showCards ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
            style={{ willChange: "transform, opacity" }}
          >
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={handleProveedoresClick}
                className="bg-gray-100 hover:bg-gray-200 text-redfutura-blue font-medium !rounded-md shadow-md hover:shadow-lg transition-all duration-300 text-center text-sm border border-gray-200"
                style={{ padding: "0.8rem 0.5rem", lineHeight: "1.2", minHeight: "3rem" }} // 80% del padding del CTA principal
              >
                Ver Proveedores
              </button>

              <button
                onClick={handleProductosClick}
                className="bg-gray-100 hover:bg-gray-200 text-redfutura-blue font-medium !rounded-md shadow-md hover:shadow-lg transition-all duration-300 text-center text-sm border border-gray-200"
                style={{ padding: "0.8rem 0.5rem", lineHeight: "1.2", minHeight: "3rem" }} // 80% del padding del CTA principal
              >
                Ver Productos
              </button>
            </div>
          </div>

          {/* SECCIÓN 4: Disclaimer - Al final */}
          <div
            className={`w-full max-w-xs mx-auto transition-all duration-400 ease-out transform ${
              showCards ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
            style={{ willChange: "transform, opacity" }}
          >
            <p className="text-white opacity-90 text-xs leading-relaxed text-center font-medium">
              {line1}
              <br />
              {line2}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
