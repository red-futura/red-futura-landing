"use client"
import { Users, ShoppingBag, HeadphonesIcon } from "lucide-react"
import { useEffect, useState, useRef } from "react"
import { eventsService } from "@/services/events-service"
import { useContactModal } from "@/contexts/contact-modal-context"

export default function Features() {
  const { openModal } = useContactModal()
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

        // Solo animar en pantallas grandes
        if (window.innerWidth >= 640) {
          setShowTitle(true)
          const scrollSpeed = Math.abs(window.scrollY - (window.lastScrollY || 0))
          const delay = scrollSpeed > 50 ? 200 : 400
          window.lastScrollY = window.scrollY
          setTimeout(() => {
            setShowCards(true)
          }, delay)
        } else {
          // Para pantallas pequeñas, mostrar todo sin animaciones
          setShowTitle(true)
          setShowCards(true)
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

  // Función para animar texto por palabras en lugar de por letras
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

  const handleCompraGrupoClick = () => {
    eventsService.trackCTAClick("compra_grupo", "features_section")
    eventsService.trackContactModalOpen("compra_grupo_features")
    openModal()
  }

  const handleCompraGarantiaClick = () => {
    eventsService.trackCTAClick("compra_garantia", "features_section")
    eventsService.trackContactModalOpen("compra_garantia_features")
    openModal()
  }

  const handleAsesoramientoClick = () => {
    eventsService.trackCTAClick("asesoramiento", "features_section")
    eventsService.trackContactModalOpen("asesoramiento_features")
    openModal()
  }

  return (
    <section className="home-section" ref={sectionRef}>
      <div className="content-container">
        {/* Título y subtítulo con espaciado consistente */}
        <div className="section-header overflow-hidden">
          <h2 className="section-title overflow-hidden">
            <AnimatedText text="Compra al Mejor Precio en hogar" isVisible={showTitle} delay={0} />
          </h2>
          <p className="section-subtitle overflow-hidden">
            <AnimatedText
              text="Compara precios y obtené acceso a listas de precio en tiempo real"
              isVisible={showTitle}
              delay={300}
            />
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 content-gap">
          {/* Todas las tarjetas aparecen deslizándose desde abajo hacia arriba */}
          <div
            className={`card-with-bg p-6 flex flex-col h-full shadow-none hover:shadow-md overflow-hidden ${window.innerWidth >= 640 ? "" : "opacity-100"}`}
            style={
              window.innerWidth >= 640
                ? {
                    opacity: showCards ? 1 : 0,
                    transform: showCards ? "translateY(0)" : "translateY(4px)",
                    transitionProperty: "opacity, transform",
                    transitionDuration: "400ms",
                    transitionTimingFunction: "cubic-bezier(0.33, 0.1, 0.25, 1)",
                    transitionDelay: "0ms",
                  }
                : {}
            }
          >
            <div className="flex justify-center mb-4">
              <div className="bg-redfutura-blue-dark rounded-full p-2 transition-colors duration-300 hover:bg-redfutura-blue">
                <Users className="h-6 w-6 sm:h-10 sm:w-10 text-white" />
              </div>
            </div>
            <h3 className="card-title text-center mb-4 h-auto flex items-center justify-center overflow-hidden">
              <AnimatedText text="Junta fuerzas con más de 140 socios integrantes" isVisible={showCards} delay={50} />
            </h3>
            <p className="card-subtitle text-redfutura-blue-dark text-center mb-4 flex-grow overflow-hidden">
              <AnimatedText
                text="Obtené un mayor poder de negociación y mejora tus márgenes con compras grupales e importaciones directas!"
                isVisible={showCards}
                delay={150}
              />
            </p>
            <div className="text-center mt-auto pt-3">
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
            className={`card-with-bg p-6 flex flex-col h-full shadow-none hover:shadow-md overflow-hidden ${window.innerWidth >= 640 ? "" : "opacity-100"}`}
            style={
              window.innerWidth >= 640
                ? {
                    opacity: showCards ? 1 : 0,
                    transform: showCards ? "translateY(0)" : "translateY(4px)",
                    transitionProperty: "opacity, transform",
                    transitionDuration: "400ms",
                    transitionTimingFunction: "cubic-bezier(0.33, 0.1, 0.25, 1)",
                    transitionDelay: "50ms",
                  }
                : {}
            }
          >
            <div className="flex justify-center mb-4">
              <div className="bg-redfutura-blue-dark rounded-full p-2 transition-colors duration-300 hover:bg-redfutura-blue">
                <ShoppingBag className="h-6 w-6 sm:h-10 sm:w-10 text-white" />
              </div>
            </div>
            <h3 className="card-title text-center mb-4 h-auto flex items-center justify-center overflow-hidden">
              <AnimatedText
                text="Acceso a los principales proveedores de Argentina"
                isVisible={showCards}
                delay={100}
              />
            </h3>
            <p className="card-subtitle text-redfutura-blue-dark text-center mb-4 flex-grow overflow-hidden">
              <AnimatedText
                text="Gestionamos la apertura de cuentas por vos y te ayudamos a resolver las gestiones comerciales."
                isVisible={showCards}
                delay={200}
              />
            </p>
            <div className="text-center mt-auto pt-3">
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
            className={`card-with-bg p-6 flex flex-col h-full shadow-none hover:shadow-md overflow-hidden ${window.innerWidth >= 640 ? "" : "opacity-100"}`}
            style={
              window.innerWidth >= 640
                ? {
                    opacity: showCards ? 1 : 0,
                    transform: showCards ? "translateY(0)" : "translateY(4px)",
                    transitionProperty: "opacity, transform",
                    transitionDuration: "400ms",
                    transitionTimingFunction: "cubic-bezier(0.33, 0.1, 0.25, 1)",
                    transitionDelay: "100ms",
                  }
                : {}
            }
          >
            <div className="flex justify-center mb-4">
              <div className="bg-redfutura-blue-dark rounded-full p-2 transition-colors duration-300 hover:bg-redfutura-blue">
                <HeadphonesIcon className="h-6 w-6 sm:h-10 sm:w-10 text-white" />
              </div>
            </div>
            <h3 className="card-title text-center mb-4 h-auto flex items-center justify-center overflow-hidden">
              <AnimatedText text="Te brindamos asesoramiento personalizado" isVisible={showCards} delay={150} />
            </h3>
            <p className="card-subtitle text-redfutura-blue-dark text-center mb-4 flex-grow overflow-hidden">
              <AnimatedText
                text="Contamos con profesionales en economía, contaduría y marketing, y el respaldo de una red con 30 años de experiencia!"
                isVisible={showCards}
                delay={250}
              />
            </p>
            <div className="text-center mt-auto pt-3">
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
