"use client"

import { UserPlus, Search, ShieldCheck, Phone } from "lucide-react"
import { useContactModal } from "@/contexts/contact-modal-context"
import { useEffect, useState, useRef } from "react"
import { useAnalytics } from "@/hooks/use-analytics"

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

  // Modificar la secuencia de animación para hacerla más fluida
  useEffect(() => {
    // Función para verificar si la sección está visible
    const checkVisibility = () => {
      if (!sectionRef.current) return

      const rect = sectionRef.current.getBoundingClientRect()
      const isInView = rect.top <= window.innerHeight * 0.75 && rect.bottom >= 0

      if (isInView && !isVisible) {
        setIsVisible(true)

        // Secuencia de arriba hacia abajo con pasos escalonados más rápidos
        setShowTitle(true)

        // Mostrar los pasos en secuencia con tiempos más cortos
        setTimeout(() => {
          setShowStep1(true)

          setTimeout(() => {
            setShowStep2(true)

            setTimeout(() => {
              setShowStep3(true)

              setTimeout(() => {
                setShowStep4(true)

                // Finalmente mostrar el CTA
                setTimeout(() => {
                  setShowCTA(true)
                }, 100) // Reducido de 150ms a 100ms
              }, 100) // Reducido de 150ms a 100ms
            }, 100) // Reducido de 150ms a 100ms
          }, 100) // Reducido de 150ms a 100ms
        }, 400) // Reducido de 500ms a 400ms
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

  // Modificar la función AnimatedText para hacerla más sutil
  const AnimatedText = ({ text, isVisible, delay = 0, className = "" }) => {
    const words = text.split(" ")

    return (
      <span className={`block overflow-hidden ${className}`}>
        {words.map((word, wordIndex) => (
          <span key={wordIndex} className="inline-block" style={{ marginRight: "0.25em" }}>
            <span
              className="inline-block transform"
              style={{
                transitionProperty: "opacity, transform",
                transitionDuration: "600ms", // Reducido de 800ms a 600ms
                transitionTimingFunction: "cubic-bezier(0.33, 0.1, 0.25, 1)", // Curva más suave
                transitionDelay: `${delay + wordIndex * 20}ms`, // Reducido de 30ms a 20ms
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(6px)", // Reducido de 10px a 6px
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
        <div className="text-center mb-12 overflow-hidden">
          <h2 className="title-section overflow-hidden">
            <AnimatedText text="Cómo funciona Red Futura" isVisible={showTitle} delay={0} />
          </h2>
          <p className="subtitle-section overflow-hidden">
            <AnimatedText
              text="Unirse a nuestra red es simple y los beneficios son inmediatos"
              isVisible={showTitle}
              delay={500}
            />
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Paso 1 - Aparece primero */}
            <div
              className={`flex flex-col items-center text-center group transform transition-all duration-600 ease-out ${
                showStep1 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6px" // Reducido de 10px a 6px
              }`}
            >
              <div className="relative mb-8">
                <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mb-2 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <Phone className="w-7 h-7 text-redfutura-red group-hover:scale-105 transition-transform" />
                </div>
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-white border-2 border-redfutura-red text-redfutura-red flex items-center justify-center font-bold text-sm">
                  1
                </div>
              </div>
              <h3 className="text-lg font-bold mb-2 text-redfutura-blue-dark overflow-hidden">
                <AnimatedText text="Contactanos" isVisible={showStep1} delay={100} />
              </h3>
              <p className="text-redfutura-blue-dark text-sm overflow-hidden">
                <AnimatedText
                  text="Completá el formulario de contacto y nos comunicaremos con vos para conocer tu negocio y explicarte cómo funciona la red."
                  isVisible={showStep1}
                  delay={200}
                />
              </p>
            </div>

            {/* Paso 2 - Aparece segundo */}
            <div
              className={`flex flex-col items-center text-center group transform transition-all duration-600 ease-out ${
                showStep2 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6px" // Reducido de 10px a 6px
              }`}
            >
              <div className="relative mb-8">
                <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mb-2 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <UserPlus className="w-7 h-7 text-redfutura-red group-hover:scale-105 transition-transform" />
                </div>
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-white border-2 border-redfutura-red text-redfutura-red flex items-center justify-center font-bold text-sm">
                  2
                </div>
              </div>
              <h3 className="text-lg font-bold mb-2 text-redfutura-blue-dark overflow-hidden">
                <AnimatedText text="Asociate" isVisible={showStep2} delay={100} />
              </h3>
              <p className="text-redfutura-blue-dark text-sm overflow-hidden">
                <AnimatedText
                  text="Una vez que decidas unirte, te daremos acceso a nuestra plataforma y te presentaremos a los proveedores que necesites."
                  isVisible={showStep2}
                  delay={200}
                />
              </p>
            </div>

            {/* Paso 3 - Aparece tercero */}
            <div
              className={`flex flex-col items-center text-center group transform transition-all duration-600 ease-out ${
                showStep3 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6px" // Reducido de 10px a 6px
              }`}
            >
              <div className="relative mb-8">
                <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mb-2 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <Search className="w-7 h-7 text-redfutura-red group-hover:scale-105 transition-transform" />
                </div>
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-white border-2 border-redfutura-red text-redfutura-red flex items-center justify-center font-bold text-sm">
                  3
                </div>
              </div>
              <h3 className="text-lg font-bold mb-2 text-redfutura-blue-dark overflow-hidden">
                <AnimatedText text="Comprá" isVisible={showStep3} delay={100} />
              </h3>
              <p className="text-redfutura-blue-dark text-sm overflow-hidden">
                <AnimatedText
                  text="Accedé a precios mayoristas, descuentos exclusivos y condiciones especiales de pago con los principales proveedores."
                  isVisible={showStep3}
                  delay={200}
                />
              </p>
            </div>

            {/* Paso 4 - Aparece cuarto */}
            <div
              className={`flex flex-col items-center text-center group transform transition-all duration-600 ease-out ${
                showStep4 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6px" // Reducido de 10px a 6px
              }`}
            >
              <div className="relative mb-8">
                <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mb-2 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <ShieldCheck className="w-7 h-7 text-redfutura-red group-hover:scale-105 transition-transform" />
                </div>
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-white border-2 border-redfutura-red text-redfutura-red flex items-center justify-center font-bold text-sm">
                  4
                </div>
              </div>
              <h3 className="text-lg font-bold mb-2 text-redfutura-blue-dark overflow-hidden">
                <AnimatedText text="Crecé" isVisible={showStep4} delay={100} />
              </h3>
              <p className="text-redfutura-blue-dark text-sm overflow-hidden">
                <AnimatedText
                  text="Mejorá tus márgenes, ampliá tu catálogo y aprovechá el respaldo de una red con más de 30 años de experiencia."
                  isVisible={showStep4}
                  delay={200}
                />
              </p>
            </div>
          </div>

          {/* CTA Button - Aparece después de los pasos */}
          <div
            className={`mt-12 text-center transform transition-all duration-600 ease-out ${
              showCTA ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6px" // Reducido de 10px a 6px
            }`}
          >
            <button
              onClick={handleCTAClick}
              className="bg-redfutura-red hover:bg-redfutura-red-dark text-white font-medium py-3 px-8 rounded-md shadow-sm hover:shadow-lg transition-shadow duration-300"
            >
              Quiero mejorar mis márgenes
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
