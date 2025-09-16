"use client"

import { Building2, Target } from "lucide-react"
import Link from "next/link"
import { useEffect, useState, useRef } from "react"
import { useComerciosCount } from "@/hooks/use-comercios-count"

export default function About() {
  const { getText } = useComerciosCount()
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
          setTimeout(() => {
            setShowCards(true)
          }, 400)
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

  return (
    <section className="home-section" ref={sectionRef}>
      <div className="content-container">
        {/* Título y subtítulo con espaciado consistente */}
        <div className="section-header overflow-hidden">
          <h2 className="section-title overflow-hidden">
            <AnimatedText text="Conoce Red Futura" isVisible={showTitle} delay={0} />
          </h2>
          <p className="section-subtitle overflow-hidden">
            <AnimatedText
              text="Somos la Red de Compras de mayor crecimiento en los últimos años"
              isVisible={showTitle}
              delay={300}
            />
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 content-gap">
          {/* Quiénes Somos - deslizándose desde la izquierda */}
          <div
            className={`card-with-bg p-6 md:p-8 flex flex-col h-full shadow-none hover:shadow-md transition-shadow duration-300 overflow-hidden ${window.innerWidth >= 640 ? "" : "opacity-100"}`}
            style={
              window.innerWidth >= 640
                ? {
                    transform: showCards ? "translateX(0)" : "translateX(-4px)",
                    opacity: showCards ? 1 : 0,
                    transition: "transform 0.4s ease-out, opacity 0.4s ease-out",
                  }
                : {}
            }
          >
            <div className="flex items-center mb-6">
              <div className="bg-redfutura-blue-dark rounded-full p-3 mr-4 transition-colors duration-300 hover:bg-redfutura-blue">
                <Building2 className="h-8 w-8 text-white" />
              </div>
              <h3 className="title-card overflow-hidden">
                <AnimatedText text="Quiénes Somos" isVisible={showCards} delay={50} />
              </h3>
            </div>
            <div className="flex-grow">
              <p className="text-redfutura-blue-dark mb-4 overflow-hidden">
                <AnimatedText
                  text="Red Futura nació en enero de 2019 con la misión de facilitar el proceso de compra para pequeñas y medianas empresas dedicadas a la venta de artículos para el hogar, muebles y tecnología."
                  isVisible={showCards}
                  delay={100}
                />
              </p>
              <p className="text-redfutura-blue-dark mb-4 overflow-hidden">
                <AnimatedText
                  text={getText(
                    "Hoy estamos conformados por más de {count} integrantes distribuidos en más de 20 provincias, todos ellos comercios atendidos por sus propios dueños, lo que les otorga un valor agregado único.",
                  )}
                  isVisible={showCards}
                  delay={200}
                />
              </p>
              <p className="text-redfutura-blue-dark mb-4 overflow-hidden">
                <AnimatedText
                  text="Nuestra red cuenta con profesionales en economía, contaduría y administración de empresas, ofreciendo un asesoramiento directo y personalizado en todas las áreas que hacen a tu negocio."
                  isVisible={showCards}
                  delay={300}
                />
              </p>
            </div>
            <div className="mt-6">
              <Link
                href="/integrantes"
                className="text-redfutura-red hover:text-redfutura-red-dark transition-colors duration-150 text-sm font-semibold inline-flex items-center border-b border-transparent hover:border-redfutura-red group"
              >
                Conoce a nuestros integrantes
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 ml-1 transform transition-transform group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Nuestra Misión - deslizándose desde la derecha */}
          <div
            className={`card-with-bg p-6 md:p-8 flex flex-col h-full shadow-none hover:shadow-md transition-shadow duration-300 overflow-hidden ${window.innerWidth >= 640 ? "" : "opacity-100"}`}
            style={
              window.innerWidth >= 640
                ? {
                    transform: showCards ? "translateX(0)" : "translateX(4px)",
                    opacity: showCards ? 1 : 0,
                    transition: "transform 0.4s ease-out, opacity 0.4s ease-out",
                  }
                : {}
            }
          >
            <div className="flex items-center mb-6">
              <div className="bg-redfutura-blue-dark rounded-full p-3 mr-4 transition-colors duration-300 hover:bg-redfutura-blue">
                <Target className="h-8 w-8 text-white" />
              </div>
              <h3 className="title-card overflow-hidden">
                <AnimatedText text="Nuestra Misión" isVisible={showCards} delay={50} />
              </h3>
            </div>
            <div className="flex-grow">
              <p className="text-redfutura-blue-dark mb-4 overflow-hidden">
                <AnimatedText
                  text="En Red Futura, nuestro objetivo es ofrecer a nuestros miembros las mejores oportunidades comerciales, con acceso a ofertas exclusivas que normalmente no son accesibles para todos."
                  isVisible={showCards}
                  delay={100}
                />
              </p>
              <p className="text-redfutura-blue-dark mb-4 overflow-hidden">
                <AnimatedText
                  text="Facilitamos la compra directa con fabricantes nacionales e internacionales, evitando intermediarios. Brindamos apoyo en la búsqueda de nuevos negocios y oportunidades de compra."
                  isVisible={showCards}
                  delay={200}
                />
              </p>
              <p className="text-redfutura-blue-dark mb-4 overflow-hidden">
                <AnimatedText
                  text="Esta unión nos permite concentrar fuerzas, reducir costos y mejorar la rentabilidad de los comercios que forman parte de Red Futura, permitiéndoles competir en primera!"
                  isVisible={showCards}
                  delay={300}
                />
              </p>
            </div>
            <div className="mt-6">
              <Link
                href="/proveedores"
                className="text-redfutura-red hover:text-redfutura-red-dark transition-colors duration-150 text-sm font-semibold inline-flex items-center border-b border-transparent hover:border-redfutura-red group"
              >
                Conoce a nuestros proveedores
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 ml-1 transform transition-transform group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
