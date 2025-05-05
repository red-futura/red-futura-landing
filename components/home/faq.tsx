"use client"

import { useState } from "react"
import { Plus, Minus } from "lucide-react"
import { useContactModal } from "@/contexts/contact-modal-context"

// Tipo para los datos de FAQ
interface FAQItem {
  id: number
  question: string
  answer: string
}

// Datos de ejemplo para las preguntas frecuentes
const faqData: FAQItem[] = [
  {
    id: 1,
    question: "¿Cómo puedo formar parte de Red Futura?",
    answer:
      "Para formar parte de Red Futura, necesitas tener un comercio dedicado a la venta de artículos para el hogar, muebles o tecnología. Puedes contactarnos a través del formulario en nuestra web o llamarnos directamente. Evaluaremos tu solicitud y te guiaremos en el proceso de incorporación.",
  },
  {
    id: 2,
    question: "¿Qué beneficios obtengo al unirme a Red Futura?",
    answer:
      "Al unirte a Red Futura obtienes múltiples beneficios: mayor poder de negociación con proveedores, mejores precios y condiciones de compra, acceso a importaciones directas, asesoramiento profesional en economía y marketing, y la posibilidad de formar parte de una red con alcance nacional y más de 30 años de experiencia.",
  },
  {
    id: 3,
    question: "¿Cómo funciona el sistema de compras colaborativas?",
    answer:
      "Nuestro sistema de compras colaborativas permite que todos los integrantes de la red puedan acceder a mejores condiciones comerciales gracias al volumen conjunto. Organizamos compras grupales periódicas, negociamos directamente con fabricantes y distribuidores, y facilitamos el acceso a productos que normalmente solo están disponibles en grandes volúmenes.",
  },
  {
    id: 4,
    question: "¿Red Futura tiene presencia en todo el país?",
    answer:
      "Sí, Red Futura cuenta con más de 140 integrantes distribuidos en más de 20 provincias de Argentina, con más de 250 puntos de venta en total. Esto nos permite tener una amplia cobertura nacional y conocer las particularidades de cada región.",
  },
  {
    id: 5,
    question: "¿Qué tipo de asesoramiento brindan a los comercios?",
    answer:
      "Brindamos asesoramiento integral que incluye: estrategias de compra y negociación, optimización de inventario, marketing y publicidad, análisis de mercado, gestión financiera, y capacitación continua para mantenerse actualizado sobre las últimas tendencias del sector.",
  },
]

export default function FAQ() {
  const [openItem, setOpenItem] = useState<number | null>(null)
  const { openModal } = useContactModal()

  const toggleItem = (id: number) => {
    setOpenItem(openItem === id ? null : id)
  }

  return (
    <section className="py-12 home-section">
      <div className="content-container">
        {/* Título con el mismo color que los subtítulos de las tarjetas */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-redfutura-blue">Preguntas frecuentes</h2>

        <div className="max-w-3xl mx-auto">
          {faqData.map((item) => (
            <div key={item.id} className="mb-4 faq-item">
              <button
                className="w-full text-left py-6 px-6 flex justify-between items-center focus:outline-none"
                onClick={() => toggleItem(item.id)}
                aria-expanded={openItem === item.id}
              >
                <h3 className="text-xl text-redfutura-blue font-medium">{item.question}</h3>
                <span
                  className={`text-gray-400 flex-shrink-0 ml-4 transition-transform ${openItem === item.id ? "rotate-180" : ""}`}
                >
                  {openItem === item.id ? <Minus className="h-6 w-6" /> : <Plus className="h-6 w-6" />}
                </span>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openItem === item.id ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="pb-6 px-6 text-redfutura-blue">{item.answer}</div>
              </div>
            </div>
          ))}
        </div>

        {/* New CTA section */}
        <div className="mt-12 text-center">
          <h3 className="text-xl font-bold mb-3 text-redfutura-blue">¿Tenés dudas?</h3>
          <button
            onClick={openModal}
            className="bg-redfutura-red hover:bg-redfutura-red-dark text-white font-medium py-3 px-8 rounded-md shadow-lg hover:shadow-xl transition-all"
          >
            Agenda un llamado
          </button>
        </div>
      </div>
    </section>
  )
}
