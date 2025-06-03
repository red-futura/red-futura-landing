"use client"
import { Users, ShoppingBag, HeadphonesIcon } from "lucide-react"
import { useContactModal } from "@/contexts/contact-modal-context"
import { useEffect, useState, useRef } from "react"
import { useAnalytics } from "@/hooks/use-analytics"

export default function Features() {
  const { openModal } = useContactModal()
  const { trackCTAClick } = useAnalytics()
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [showTitle, setShowTitle] = useState(false)
  const [showCards, setShowCards] = useState(false)

  useEffect(() => {
    // Función para verificar si la sección está visible
    const checkVisibility = () => {
      if (!sectionRef.current) return

      const rect = sectionRef.current.getBoundingClientRect()
      const isInView = rect.top <= window.innerHeight * 0.75 && rect.bottom >= 0

      if (isInView && !isVisible) {
        setIsVisible(true)

        // Primero mostrar el título
        setShowTitle(true)

        // Después mostrar las tarjetas
        setTimeout(() => {
          setShowCards(true)
        }, 500) // Mismo tiempo que el header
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

  // Función para animar texto por palabras en lugar de por letras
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

  const handleCompraGrupoClick = () => {
    trackCTAClick("home_section", "home_page")
    openModal()
  }

  const handleCompraGarantiaClick = () => {
    trackCTAClick("home_section", "home_page")
    openModal()
  }

  const handleAsesoramientoClick = () => {
    trackCTAClick("home_section", "home_page")
    openModal()
  }

  return (
    <section className="home-section" ref={sectionRef}>
      <div className="content-container">
        {/* Título y subtítulo aparecen primero */}
        <div className="overflow-hidden mb-12">
          <h2 className="section-title overflow-hidden">
            <AnimatedText text="Compra al Mejor Precio en hogar" isVisible={showTitle} delay={0} />
          </h2>
          <p className="subtitle-section overflow-hidden">
            <AnimatedText
              text="Compara precios y obtené acceso a listas de precio en tiempo real"
              isVisible={showTitle}
              delay={500}
            />
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 content-gap">
          {/* Todas las tarjetas aparecen deslizándose desde abajo hacia arriba */}
          <div
            className="card-with-bg p-8 flex flex-col h-full shadow-none hover:shadow-md overflow-hidden"
            style={{
              opacity: showCards ? 1 : 0,
              transform: showCards ? "translateY(0)" : "translateY(6px)", // Reducido de 10px a 6px
              transitionProperty: "opacity, transform",
              transitionDuration: "600ms", // Reducido de 800ms a 600ms
              transitionTimingFunction: "cubic-bezier(0.33, 0.1, 0.25, 1)", // Curva más suave
              transitionDelay: "0ms",
            }}
          >
            <div className="flex justify-center mb-6">
              <div className="bg-redfutura-blue-dark rounded-full p-3 transition-colors duration-300 hover:bg-redfutura-blue">
                <Users className="h-10 w-10 text-white" />
              </div>
            </div>
            <h3 className="card-title text-center mb-6 h-auto flex items-center justify-center overflow-hidden">
              <AnimatedText text="Junta fuerzas con más de 140 socios integrantes" isVisible={showCards} delay={100} />
            </h3>
            <p className="card-subtitle text-redfutura-blue-dark text-center mb-6 flex-grow overflow-hidden">
              <AnimatedText
                text="Obtené un mayor poder de negociación y mejora tus márgenes con compras grupales e importaciones directas!"
                isVisible={showCards}
                delay={300}
              />
            </p>
            <div className="text-center mt-auto pt-4">
              <button
                onClick={handleCompraGrupoClick}
                className="text-redfutura-red hover:text-redfutura-red-dark transition-colors duration-150 text-sm font-semibold flex items-center justify-center mx-auto border-b border-transparent hover:border-redfutura-red group"
              >
                Compra en grupo
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 ml-1 transform transition-transform group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Beneficio 2 */}
          <div
            className="card-with-bg p-8 flex flex-col h-full shadow-none hover:shadow-md overflow-hidden"
            style={{
              opacity: showCards ? 1 : 0,
              transform: showCards ? "translateY(0)" : "translateY(6px)", // Reducido de 10px a 6px
              transitionProperty: "opacity, transform",
              transitionDuration: "600ms", // Reducido de 800ms a 600ms
              transitionTimingFunction: "cubic-bezier(0.33, 0.1, 0.25, 1)", // Curva más suave
              transitionDelay: "100ms", // Reducido de 150ms a 100ms
            }}
          >
            <div className="flex justify-center mb-6">
              <div className="bg-redfutura-blue-dark rounded-full p-3 transition-colors duration-300 hover:bg-redfutura-blue">
                <ShoppingBag className="h-10 w-10 text-white" />
              </div>
            </div>
            <h3 className="card-title text-center mb-6 h-auto flex items-center justify-center overflow-hidden">
              <AnimatedText
                text="Acceso a los principales proveedores de Argentina"
                isVisible={showCards}
                delay={200}
              />
            </h3>
            <p className="card-subtitle text-redfutura-blue-dark text-center mb-6 flex-grow overflow-hidden">
              <AnimatedText
                text="Gestionamos la apertura de cuentas por vos y te ayudamos a resolver las gestiones comerciales."
                isVisible={showCards}
                delay={400}
              />
            </p>
            <div className="text-center mt-auto pt-4">
              <button
                onClick={handleCompraGarantiaClick}
                className="text-redfutura-red hover:text-redfutura-red-dark transition-colors duration-150 text-sm font-semibold flex items-center justify-center mx-auto border-b border-transparent hover:border-redfutura-red group"
              >
                Compra con garantía
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 ml-1 transform transition-transform group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Beneficio 3 */}
          <div
            className="card-with-bg p-8 flex flex-col h-full shadow-none hover:shadow-md overflow-hidden"
            style={{
              opacity: showCards ? 1 : 0,
              transform: showCards ? "translateY(0)" : "translateY(6px)", // Reducido de 10px a 6px
              transitionProperty: "opacity, transform",
              transitionDuration: "600ms", // Reducido de 800ms a 600ms
              transitionTimingFunction: "cubic-bezier(0.33, 0.1, 0.25, 1)", // Curva más suave
              transitionDelay: "200ms", // Reducido de 300ms a 200ms
            }}
          >
            <div className="flex justify-center mb-6">
              <div className="bg-redfutura-blue-dark rounded-full p-3 transition-colors duration-300 hover:bg-redfutura-blue">
                <HeadphonesIcon className="h-10 w-10 text-white" />
              </div>
            </div>
            <h3 className="card-title text-center mb-6 h-auto flex items-center justify-center overflow-hidden">
              <AnimatedText text="Te brindamos asesoramiento personalizado" isVisible={showCards} delay={300} />
            </h3>
            <p className="card-subtitle text-redfutura-blue-dark text-center mb-6 flex-grow overflow-hidden">
              <AnimatedText
                text="Contamos con profesionales en economía, contaduría y marketing, y el respaldo de una red con 30 años de experiencia!"
                isVisible={showCards}
                delay={500}
              />
            </p>
            <div className="text-center mt-auto pt-4">
              <button
                onClick={handleAsesoramientoClick}
                className="text-redfutura-red hover:text-redfutura-red-dark transition-colors duration-150 text-sm font-semibold flex items-center justify-center mx-auto border-b border-transparent hover:border-redfutura-red group"
              >
                Recibe asesoramiento
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 ml-1 transform transition-transform group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
