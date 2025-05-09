"use client"

import { Building2, Target } from "lucide-react"
import Link from "next/link"
import { useEffect, useState, useRef } from "react"

export default function About() {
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

        // Secuencia de arriba hacia abajo
        setShowTitle(true)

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

  return (
    <section className="home-section" ref={sectionRef}>
      <div className="content-container">
        {/* Título con el azul oscuro del logo - deslizándose desde abajo hacia arriba */}
        <div className="overflow-hidden mb-12">
          <h2 className="title-section overflow-hidden">
            <AnimatedText text="Conoce Red Futura" isVisible={showTitle} delay={0} />
          </h2>
          <p className="subtitle-section overflow-hidden">
            <AnimatedText
              text="Somos la Red de Compras de mayor crecimiento en los últimos años"
              isVisible={showTitle}
              delay={500}
            />
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 content-gap">
          {/* Quiénes Somos - deslizándose desde la izquierda */}
          <div
            className="card-with-bg p-8 flex flex-col h-full shadow-none hover:shadow-md transition-shadow duration-300 overflow-hidden"
            style={{
              transform: showCards ? "translateX(0)" : "translateX(-6px)", // Reducido de -10px a -6px
              opacity: showCards ? 1 : 0,
              transition: "transform 0.6s ease-out, opacity 0.6s ease-out", // Reducido de 0.8s y 0.7s a 0.6s
            }}
          >
            <div className="flex items-center mb-6">
              <div className="bg-redfutura-blue-dark rounded-full p-3 mr-4 transition-colors duration-300 hover:bg-redfutura-blue">
                <Building2 className="h-8 w-8 text-white" />
              </div>
              <h3 className="title-card overflow-hidden">
                <AnimatedText text="Quiénes Somos" isVisible={showCards} delay={100} />
              </h3>
            </div>
            <div className="flex-grow">
              <p className="text-redfutura-blue-dark mb-4 overflow-hidden">
                <AnimatedText
                  text="Red Futura nació en enero de 2019 con la misión de facilitar el proceso de compra para pequeñas y medianas empresas dedicadas a la venta de artículos para el hogar, muebles y tecnología."
                  isVisible={showCards}
                  delay={200}
                />
              </p>
              <p className="text-redfutura-blue-dark mb-4 overflow-hidden">
                <AnimatedText
                  text="Hoy estamos conformados por más de 140 integrantes distribuidos en +20 provincias, todos ellos comercios atendidos por sus propios dueños, lo que les otorga un valor agregado único."
                  isVisible={showCards}
                  delay={400}
                />
              </p>
              <p className="text-redfutura-blue-dark mb-4 overflow-hidden">
                <AnimatedText
                  text="Nuestra red cuenta con profesionales en economía, contaduría y administración de empresas, ofreciendo un asesoramiento directo y personalizado en todas las áreas que hacen a tu negocio."
                  isVisible={showCards}
                  delay={600}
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
            className="card-with-bg p-8 flex flex-col h-full shadow-none hover:shadow-md transition-shadow duration-300 overflow-hidden"
            style={{
              transform: showCards ? "translateX(0)" : "translateX(6px)", // Reducido de 10px a 6px
              opacity: showCards ? 1 : 0,
              transition: "transform 0.6s ease-out, opacity 0.6s ease-out", // Reducido de 0.8s y 0.7s a 0.6s
            }}
          >
            <div className="flex items-center mb-6">
              <div className="bg-redfutura-blue-dark rounded-full p-3 mr-4 transition-colors duration-300 hover:bg-redfutura-blue">
                <Target className="h-8 w-8 text-white" />
              </div>
              <h3 className="title-card overflow-hidden">
                <AnimatedText text="Nuestra Misión" isVisible={showCards} delay={100} />
              </h3>
            </div>
            <div className="flex-grow">
              <p className="text-redfutura-blue-dark mb-4 overflow-hidden">
                <AnimatedText
                  text="En Red Futura, nuestro objetivo es ofrecer a nuestros miembros las mejores oportunidades comerciales, con acceso a ofertas exclusivas que normalmente no son accesibles para todos."
                  isVisible={showCards}
                  delay={200}
                />
              </p>
              <p className="text-redfutura-blue-dark mb-4 overflow-hidden">
                <AnimatedText
                  text="Facilitamos la compra directa con fabricantes nacionales e internacionales, evitando intermediarios. Brindamos apoyo en la búsqueda de nuevos negocios y oportunidades de compra."
                  isVisible={showCards}
                  delay={400}
                />
              </p>
              <p className="text-redfutura-blue-dark mb-4 overflow-hidden">
                <AnimatedText
                  text="Esta unión nos permite concentrar fuerzas, reducir costos y mejorar la rentabilidad de los comercios que forman parte de Red Futura, permitiéndoles competir en primera!"
                  isVisible={showCards}
                  delay={600}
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
