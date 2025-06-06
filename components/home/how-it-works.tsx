"use client"

import { UserPlus, Search, ShieldCheck, Phone } from "lucide-react"
import { useContactModal } from "@/contexts/contact-modal-context"
import { useEffect, useState, useRef } from "react"
import { useAnalytics } from "@/hooks/use-analytics"
import TrackedCTAButton from "@/services/tracked-cta-button"

export default function HowItWorks() {
  const { openModal } = useContactModal()
  const { trackCTAClick } = useAnalytics()
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [showTitle, setShowTitle] = useState(false)
  const [showStep1, setShowStep1] = useState(false)
  const [showStep2, setShowStep2] = useState(false)
  const [showStep3, setShowStep3] = useState(false)
  const [showStep4, setShowStep4] = useState(false)
  const [showCTA, setShowCTA] = useState(false)

  useEffect(() => {
    // Función para verificar si la sección está visible
    const checkVisibility = () => {
      if (!sectionRef.current) return

      const rect = sectionRef.current.getBoundingClientRect()
      const isInView = rect.top <= window.innerHeight * 0.75 && rect.bottom >= 0

      if (isInView && !isVisible) {
        setIsVisible(true)

        // Solo animar en pantallas grandes
        if (window.innerWidth >= 640) {
          const scrollSpeed = Math.abs(window.scrollY - (window.lastScrollY || 0))
          const baseDelay = scrollSpeed > 50 ? 200 : 300
          const stepDelay = scrollSpeed > 50 ? 50 : 80
          window.lastScrollY = window.scrollY

          setShowTitle(true)

          setTimeout(() => {
            setShowStep1(true)
            setTimeout(() => {
              setShowStep2(true)
              setTimeout(() => {
                setShowStep3(true)
                setTimeout(() => {
                  setShowStep4(true)
                  setTimeout(() => {
                    setShowCTA(true)
                  }, stepDelay)
                }, stepDelay)
              }, stepDelay)
            }, stepDelay)
          }, baseDelay)
        } else {
          // Para pantallas pequeñas, mostrar todo sin animaciones
          setShowTitle(true)
          setShowStep1(true)
          setShowStep2(true)
          setShowStep3(true)
          setShowStep4(true)
          setShowCTA(true)
        }
      }
    }

    // Verificar visibilidad inicial
    checkVisibility()

    // Agregar listener de scroll
    window.addEventListener("scroll", checkVisibility)

    return () => {
      window.removeEventListener("scroll", checkVisibility)
    }
  }, [isVisible])

  // Función para animar texto por palabras
  const AnimatedText = ({ text, isVisible, delay = 0, className = "" }) => {
    const words = text.split(" ")
    const isSmallScreen = window.innerWidth < 640

    if (isSmallScreen) {
      return <span className={className}>{text}</span>
    }

    return (
      <span className={`block overflow-hidden ${className}`}>
        {words.map((word, wordIndex) => (
          <span key={wordIndex} className="inline-block" style={{ marginRight: "0.25em" }}>
            <span
              className="inline-block transform"
              style={{
                transitionProperty: "opacity, transform",
                transitionDuration: "400ms",
                transitionTimingFunction: "cubic-bezier(0.33, 0.1, 0.25, 1)",
                transitionDelay: `${delay + wordIndex * 15}ms`,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(4px)",
              }}
            >
              {word}
            </span>
          </span>
        ))}
      </span>
    )
  }

  const handleCTAClick = () => {
    trackCTAClick("home_section", "home_page")
    openModal()
  }

  return (
    <section className="home-section" ref={sectionRef}>
      <div className="content-container">
        {/* Título y subtítulo con espaciado consistente */}
        <div className="section-header text-center overflow-hidden">
          <h2 className="section-title overflow-hidden">
            <AnimatedText text="Cómo funciona Red Futura" isVisible={showTitle} delay={0} />
          </h2>
          <p className="section-subtitle overflow-hidden">
            <AnimatedText
              text="Unirse a nuestra red es simple y los beneficios son inmediatos"
              isVisible={showTitle}
              delay={300}
            />
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 content-gap">
            {/* Paso 1 - Aparece primero */}
            <div
              className={`flex flex-col items-center text-center group ${window.innerWidth >= 640 ? "transform transition-all duration-400 ease-out" : "opacity-100"} ${
                showStep1 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4px"
              }`}
            >
              <div className="relative mb-6">
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-red-50 flex items-center justify-center mb-2 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <Phone className="w-5 h-5 sm:w-7 sm:h-7 text-redfutura-red group-hover:scale-105 transition-transform" />
                </div>
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-white border-2 border-redfutura-red text-redfutura-red flex items-center justify-center font-bold text-xs sm:text-sm">
                  1
                </div>
              </div>
              <h3 className="text-base sm:text-lg font-bold mb-2 text-redfutura-blue-dark overflow-hidden">
                <AnimatedText text="Contactanos" isVisible={showStep1} delay={50} />
              </h3>
              <p className="text-redfutura-blue-dark text-xs sm:text-sm overflow-hidden">
                <AnimatedText
                  text="Completá el formulario de contacto y nos comunicaremos con vos para conocer tu negocio y explicarte cómo funciona la red."
                  isVisible={showStep1}
                  delay={100}
                />
              </p>
            </div>

            {/* Paso 2 - Aparece segundo */}
            <div
              className={`flex flex-col items-center text-center group ${window.innerWidth >= 640 ? "transform transition-all duration-400 ease-out" : "opacity-100"} ${
                showStep2 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4px"
              }`}
            >
              <div className="relative mb-6">
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-red-50 flex items-center justify-center mb-2 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <UserPlus className="w-5 h-5 sm:w-7 sm:h-7 text-redfutura-red group-hover:scale-105 transition-transform" />
                </div>
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-white border-2 border-redfutura-red text-redfutura-red flex items-center justify-center font-bold text-xs sm:text-sm">
                  2
                </div>
              </div>
              <h3 className="text-base sm:text-lg font-bold mb-2 text-redfutura-blue-dark overflow-hidden">
                <AnimatedText text="Asociate" isVisible={showStep2} delay={50} />
              </h3>
              <p className="text-redfutura-blue-dark text-xs sm:text-sm overflow-hidden">
                <AnimatedText
                  text="Una vez que decidas unirte, te daremos acceso a nuestra plataforma y te presentaremos a los proveedores que necesites."
                  isVisible={showStep2}
                  delay={100}
                />
              </p>
            </div>

            {/* Paso 3 - Aparece tercero */}
            <div
              className={`flex flex-col items-center text-center group ${window.innerWidth >= 640 ? "transform transition-all duration-400 ease-out" : "opacity-100"} ${
                showStep3 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4px"
              }`}
            >
              <div className="relative mb-6">
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-red-50 flex items-center justify-center mb-2 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <Search className="w-5 h-5 sm:w-7 sm:h-7 text-redfutura-red group-hover:scale-105 transition-transform" />
                </div>
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-white border-2 border-redfutura-red text-redfutura-red flex items-center justify-center font-bold text-xs sm:text-sm">
                  3
                </div>
              </div>
              <h3 className="text-base sm:text-lg font-bold mb-2 text-redfutura-blue-dark overflow-hidden">
                <AnimatedText text="Comprá" isVisible={showStep3} delay={50} />
              </h3>
              <p className="text-redfutura-blue-dark text-xs sm:text-sm overflow-hidden">
                <AnimatedText
                  text="Accedé a precios mayoristas, descuentos exclusivos y condiciones especiales de pago con los principales proveedores."
                  isVisible={showStep3}
                  delay={100}
                />
              </p>
            </div>

            {/* Paso 4 - Aparece cuarto */}
            <div
              className={`flex flex-col items-center text-center group ${window.innerWidth >= 640 ? "transform transition-all duration-400 ease-out" : "opacity-100"} ${
                showStep4 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4px"
              }`}
            >
              <div className="relative mb-6">
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-red-50 flex items-center justify-center mb-2 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <ShieldCheck className="w-5 h-5 sm:w-7 sm:h-7 text-redfutura-red group-hover:scale-105 transition-transform" />
                </div>
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-white border-2 border-redfutura-red text-redfutura-red flex items-center justify-center font-bold text-xs sm:text-sm">
                  4
                </div>
              </div>
              <h3 className="text-base sm:text-lg font-bold mb-2 text-redfutura-blue-dark overflow-hidden">
                <AnimatedText text="Crecé" isVisible={showStep4} delay={50} />
              </h3>
              <p className="text-redfutura-blue-dark text-xs sm:text-sm overflow-hidden">
                <AnimatedText
                  text="Mejorá tus márgenes, ampliá tu catálogo y aprovechá el respaldo de una red con más de 30 años de experiencia."
                  isVisible={showStep4}
                  delay={100}
                />
              </p>
            </div>
          </div>

          {/* CTA Button - Aparece después de los pasos */}
          <div
            className={`mt-8 md:mt-12 text-center ${window.innerWidth >= 640 ? "transform transition-all duration-400 ease-out" : "opacity-100"} ${
              showCTA ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4px"
            }`}
          >
            <TrackedCTAButton
              ctaType="home_section"
              location="home_page"
              className="bg-redfutura-red hover:bg-redfutura-red-dark text-white font-medium py-3 px-8 rounded-md shadow-sm hover:shadow-lg transition-shadow duration-300"
            >
              Quiero mejorar mis márgenes
            </TrackedCTAButton>
          </div>
        </div>
      </div>
    </section>
  )
}
