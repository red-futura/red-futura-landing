"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useContactModal } from "@/contexts/contact-modal-context"

const testimonials = [
  {
    id: 1,
    name: "Juan Pérez",
    position: "Dueño de Electrohogar",
    content:
      "Desde que nos unimos a Red Futura, nuestras ventas han aumentado un 30%. El poder de negociación colectivo nos ha permitido ofrecer mejores precios a nuestros clientes.",
    image: "/confident-city-leader.png",
  },
  {
    id: 2,
    name: "María González",
    position: "Gerente de Casa Muebles",
    content:
      "El asesoramiento personalizado de Red Futura ha sido clave para optimizar nuestro inventario. Ahora tenemos los productos que nuestros clientes realmente buscan.",
    image: "/confident-executive.png",
  },
  {
    id: 3,
    name: "Carlos Rodríguez",
    position: "Director de Tecnología Hogar",
    content:
      "La red de proveedores a la que tenemos acceso gracias a Red Futura nos ha permitido expandir nuestra oferta de productos y diferenciarnos de la competencia.",
    image: "/confident-executive-meeting.png",
  },
  {
    id: 4,
    name: "Laura Martínez",
    position: "Propietaria de Hogar & Deco",
    content:
      "Gracias a Red Futura hemos podido competir con grandes cadenas. La colaboración entre comercios nos ha permitido crecer en un mercado cada vez más competitivo.",
    image: "/confident-entrepreneur.png",
  },
  {
    id: 5,
    name: "Roberto Sánchez",
    position: "Gerente de Ventas en TechHome",
    content:
      "Los eventos y capacitaciones de Red Futura nos mantienen actualizados sobre las últimas tendencias del mercado. Es mucho más que una red de compras.",
    image: "/diverse-sales-team.png",
  },
]

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [visibleTestimonials, setVisibleTestimonials] = useState<typeof testimonials>([])
  const [windowWidth, setWindowWidth] = useState(0)
  const { openModal } = useContactModal()

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth)
    }

    // Set initial width
    handleResize()

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  useEffect(() => {
    // Determine how many testimonials to show based on screen width
    let itemsToShow = 1
    if (windowWidth >= 1024) {
      itemsToShow = 3
    } else if (windowWidth >= 640) {
      itemsToShow = 2
    }

    // Create a circular array of testimonials
    const visible = []
    for (let i = 0; i < itemsToShow; i++) {
      const index = (currentIndex + i) % testimonials.length
      visible.push(testimonials[index])
    }

    setVisibleTestimonials(visible)
  }, [currentIndex, windowWidth])

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-12 home-section">
      <div className="content-container">
        {/* Título con el azul oscuro del logo */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-redfutura-blue-dark">
          Lo que dicen nuestros asociados
        </h2>
        <p className="text-lg text-redfutura-blue-dark text-center mb-16 max-w-3xl mx-auto">
          Más de 140 comercios ya confían en Red Futura para crecer sus negocios
        </p>

        <div className="relative">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {visibleTestimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="testimonial-card p-6 h-full flex flex-col transform transition-transform hover:scale-105"
              >
                <div className="flex items-center mb-4">
                  <div className="relative h-14 w-14 rounded-full overflow-hidden mr-4 border-2 border-redfutura-blue-light">
                    <Image
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold text-redfutura-blue-dark text-base">{testimonial.name}</h3>
                    <p className="text-sm text-redfutura-blue-dark h-5">{testimonial.position}</p>
                  </div>
                </div>
                <p className="text-redfutura-blue-dark italic flex-grow">{testimonial.content}</p>
                <div className="mt-4 flex">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="h-5 w-5 text-yellow-400"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-.118L2.98 8.72c-.783-.57-.38-1.81.588-.181h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Navigation buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-8 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 focus:outline-none"
            aria-label="Testimonio anterior"
          >
            <ChevronLeft className="h-6 w-6 text-redfutura-blue-dark" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-8 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 focus:outline-none"
            aria-label="Testimonio siguiente"
          >
            <ChevronRight className="h-6 w-6 text-redfutura-blue-dark" />
          </button>

          {/* Indicators */}
          <div className="flex justify-center mt-10 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentIndex ? "w-8 bg-redfutura-blue-dark" : "w-2 bg-gray-300"
                }`}
                aria-label={`Ir al testimonio ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* CTA actualizado */}
        <div className="mt-12 text-center">
          <button
            onClick={openModal}
            className="bg-redfutura-red hover:bg-redfutura-red-dark text-white font-medium py-3 px-8 rounded-md shadow-lg hover:shadow-xl transition-all"
            aria-label="Quiero sumarme a la red"
          >
            Quiero sumarme a la red
          </button>
        </div>
      </div>
    </section>
  )
}
