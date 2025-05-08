"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { useContactModal } from "@/contexts/contact-modal-context"
// Tipo para los datos de FAQ
interface FAQItem {
  id: number
  question: string
  answer: string
}

// Datos actualizados para las preguntas frecuentes
const faqData: FAQItem[] = [
  {
    id: 1,
    question: "¿Cómo sumarme a Red Futura?",
    answer:
      "Es simple: completá el formulario en nuestra web, agendamos una llamada y te guiamos en todo el proceso. En pocos días estarás aprovechando todos los beneficios de nuestra red de más de 140 comercios en Argentina.",
  },
  {
    id: 2,
    question: "¿Qué ventajas tiene formar parte de Red Futura?",
    answer:
      "Al unirte a nuestra red, obtienes poder de negociación colectivo para conseguir precios mayoristas exclusivos y mejores condiciones de financiación. Negociamos directamente con fabricantes, accedes a miles de productos con mejores márgenes y recibes asesoramiento personalizado para hacer crecer tu negocio.",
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
    answer:
      "En todo el país, con más de 140 comercios en 20+ provincias y 250+ puntos de venta. Esta red nacional facilita la logística compartida, reduce costos de envío y mejora los tiempos de entrega para todos nuestros asociados.",
  },
]

export default function FAQ() {
  const [openItem, setOpenItem] = useState<number | null>(null)
  const { openModal } = useContactModal()

  const toggleItem = (id: number) => {
    setOpenItem(openItem === id ? null : id)
  }

  return (
    <section className="home-section bg-gray-50">
      <div className="content-container">
        {/* Título con el mismo color que los subtítulos de las tarjetas */}
        <h2 className="title-section mb-16 text-center">Preguntas frecuentes</h2>

        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
            {faqData.map((item, index) => (
              <div
                key={item.id}
                className={`border-b border-gray-100 last:border-b-0 ${openItem === item.id ? "bg-gray-50" : ""}`}
              >
                <button
                  className="w-full text-left py-6 px-8 flex justify-between items-center focus:outline-none transition-colors duration-200 hover:bg-gray-50"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={openItem === item.id}
                >
                  <h3 className="text-xl text-redfutura-blue font-medium pr-4">{item.question}</h3>
                  <div
                    className={`flex-shrink-0 bg-redfutura-red text-white rounded-full p-1 transition-transform duration-300 ${
                      openItem === item.id ? "rotate-180" : ""
                    }`}
                  >
                    <ChevronDown className="h-5 w-5" />
                  </div>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    openItem === item.id ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="pb-6 px-8 text-redfutura-blue">{item.answer}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
