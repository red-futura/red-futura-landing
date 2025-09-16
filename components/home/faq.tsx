"use client"

import { useState, useEffect, useRef } from "react"
import { ChevronDown } from "lucide-react"
import { useContactModal } from "@/contexts/contact-modal-context"
import CTAButton from "@/components/shared/cta-button"
import { useComerciosCount } from "@/hooks/use-comercios-count"

// Tipo para los datos de FAQ
interface FAQItem {
  id: number
  question: string
  answer: string | ((count: number) => string)
}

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

export default function FAQ() {
  const [openItem, setOpenItem] = useState<number | null>(null)
  const { openModal } = useContactModal()
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [showTitle, setShowTitle] = useState(false)
  const [showFAQs, setShowFAQs] = useState(false)
  const { count } = useComerciosCount()

  // Datos actualizados para las preguntas frecuentes
  const faqData: FAQItem[] = [
    {
      id: 1,
      question: "¿Cómo sumarme a Red Futura?",
      answer: (count: number) =>
        `Es simple: completá el formulario en nuestra web, agendamos una llamada y te guiamos en todo el proceso. En pocos días estarás aprovechando todos los beneficios de nuestra red de más de ${count} comercios en Argentina.`,
    },
    {
      id: 2,
      question: "¿Qué ventajas tiene formar parte de Red Futura?",
      answer:
        "Al unirte a nuestra red, obtienes poder de negociación colectivo para conseguir precios directo de fábrica y mejores condiciones de financiación. Negociamos directamente con fabricantes, accedes a miles de productos con mejores márgenes y recibes asesoramiento personalizado para hacer crecer tu negocio.",
    },
    {
      id: 3,
      question: "¿Qué es la garantía Red Futura?",
      answer:
        "Trabajamos exclusivamente con proveedores confiables que tienen historial comprobado de cumplimiento. Te brindamos respaldo total en tus operaciones comerciales y mediamos activamente ante cualquier inconveniente de service o plazos de entrega, protegiendo tu inversión.",
    },
    {
      id: 4,
      question: "¿Qué asesoramiento recibo?",
      answer:
        "Te ayudamos a analizar tu flujo de caja y márgenes para optimizar tus compras. Te ayudamos a implementar estrategias para aumentar ventas, incluyendo la posibilidad de realizar el marketing digital con nosotros.",
    },
    {
      id: 5,
      question: "¿Dónde opera Red Futura?",
      answer: (count: number) =>
        `En todo el país, con más de ${count} comercios en 20+ provincias y 250+ puntos de venta. Esta red nacional facilita la logística compartida, reduce costos de envío y mejora los tiempos de entrega para todos nuestros asociados.`,
    },
  ]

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
            setShowFAQs(true)
          }, 400)
        } else {
          // Para pantallas pequeñas, mostrar todo sin animaciones
          setShowTitle(true)
          setShowFAQs(true)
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

  const toggleItem = (id: number) => {
    setOpenItem(openItem === id ? null : id)
  }

  const getAnswerText = (answer: string | ((count: number) => string)) => {
    return typeof answer === "function" ? answer(count) : answer
  }

  return (
    <section className="home-section bg-gray-50" ref={sectionRef}>
      <div className="content-container">
        {/* Título con espaciado consistente */}
        <div className="section-header overflow-hidden">
          <h2 className="section-title text-center overflow-hidden">
            <AnimatedText text="Preguntas frecuentes" isVisible={showTitle} delay={0} />
          </h2>
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Contenedor principal deslizándose hacia arriba */}
          <div
            className={`bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 ${window.innerWidth >= 640 ? "" : "opacity-100"}`}
            style={
              window.innerWidth >= 640
                ? {
                    transform: showFAQs ? "translateY(0)" : "translateY(4px)",
                    opacity: showFAQs ? 1 : 0,
                    transition: "transform 0.4s ease-out, opacity 0.4s ease-out",
                  }
                : {}
            }
          >
            {faqData.map((item, index) => (
              <div
                key={item.id}
                className={`border-b border-gray-100 last:border-b-0 ${openItem === item.id ? "bg-gray-50" : ""} ${window.innerWidth >= 640 ? "" : "opacity-100"}`}
                style={
                  window.innerWidth >= 640
                    ? {
                        transitionDelay: `${index * 60}ms`,
                        opacity: showFAQs ? 1 : 0,
                        transform: showFAQs ? "translateY(0)" : "translateY(3px)",
                        transition: "opacity 0.4s ease-out, transform 0.4s ease-out",
                      }
                    : {}
                }
              >
                <button
                  className="w-full text-left py-6 px-8 flex justify-between items-center focus:outline-none transition-colors duration-200 hover:bg-gray-50"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={openItem === item.id}
                >
                  <h3 className="text-xl text-redfutura-blue font-medium pr-4 overflow-hidden">
                    <AnimatedText text={item.question} isVisible={showFAQs} delay={index * 80 + 50} />
                  </h3>
                  <div
                    className={`flex-shrink-0 bg-redfutura-red text-white rounded-full p-1 transition-transform duration-300 ${
                      openItem === item.id ? "rotate-180" : ""
                    }`}
                  >
                    <ChevronDown className="h-5 w-5" />
                  </div>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-400 ease-in-out ${
                    openItem === item.id ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="pb-6 px-8 text-redfutura-blue">{getAnswerText(item.answer)}</div>
                </div>
              </div>
            ))}
          </div>
          <div
            className={`mt-8 md:mt-10 flex justify-center ${window.innerWidth >= 640 ? "" : "opacity-100"}`}
            style={
              window.innerWidth >= 640
                ? {
                    opacity: showFAQs ? 1 : 0,
                    transform: showFAQs ? "translateY(0)" : "translateY(4px)",
                    transition: "opacity 0.4s ease-out, transform 0.4s ease-out",
                    transitionDelay: "200ms",
                  }
                : {}
            }
          >
            <CTAButton
              ctaType="faq_section"
              location="home_page"
              className="bg-redfutura-red hover:bg-redfutura-red-dark text-white font-medium py-3 px-6 rounded-md shadow-sm hover:shadow-lg transition-all duration-150"
            >
              Tengo otra pregunta
            </CTAButton>
          </div>
        </div>
      </div>
    </section>
  )
}
