"use client"

import { useState, useEffect, useRef } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useContactModal } from "@/contexts/contact-modal-context"
import OptimizedImage from "@/components/shared/optimized-image"
import CTAButton from "@/components/shared/cta-button"

const testimonials = [
  {
    id: 1,
    name: "Ricardo Clerici",
    position: "R Arenaza",
    content:
      "Estoy super contento con el grupo. Vivo en un pueblo muy pequeño y la única forma de competir con las grandes cadenas es a través de la red. Jorge siempre se preocupa y me ayuda a conseguir nuevos proveedores!",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 2,
    name: "Ricardo Candina",
    position: "Cooperativa Pipeca",
    content:
      "El asesoramiento personalizado de Red Futura ha sido clave para optimizar nuestro inventario. Ahora tenemos los productos que nuestros clientes realmente buscan.",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 3,
    name: "Horacio Salmeron",
    position: "Salmeron Hogar",
    content:
      "La red de proveedores a la que tenemos acceso gracias a Red Futura nos ha permitido expandir nuestra oferta de productos y diferenciarnos de la competencia.",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 4,
    name: "Lionel Giorgi",
    position: "Catedral Andina",
    content:
      "Gracias a Red Futura hemos podido competir con grandes cadenas. La colaboración entre comercios nos ha permitido crecer en un mercado cada vez más competitivo.",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 5,
    name: "Flavia Lombardo",
    position: "Lombardo Hogar",
    content:
      "Los eventos y capacitaciones de Red Futura nos mantienen actualizados sobre las últimas tendencias del mercado. Es mucho más que una red de compras.",
    image: "/placeholder.svg?height=200&width=200",
  },
]

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [visibleTestimonials, setVisibleTestimonials] = useState<typeof testimonials>([])
  const [windowWidth, setWindowWidth] = useState(0)
  const { openModal } = useContactModal()
  const [isAnimating, setIsAnimating] = useState(false)
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [showTitle, setShowTitle] = useState(false)
  const [showTestimonials, setShowTestimonials] = useState(false)
  const [showControls, setShowControls] = useState(false)
  const [loadedImages, setLoadedImages] = useState<Record<string, boolean>>({})
  const [isSmallScreen, setIsSmallScreen] = useState(false)
  const [isClient, setIsClient] = useState(false)

  // Establecer que estamos en el cliente después del primer renderizado
  useEffect(() => {
    setIsClient(true)
  }, [])

  // Precargar solo las primeras 3 imágenes (o menos según el ancho de pantalla)
  useEffect(() => {
    if (!isClient) return

    let itemsToPreload = 1
    if (window.innerWidth >= 1024) {
      itemsToPreload = 3
    } else if (window.innerWidth >= 640) {
      itemsToPreload = 2
    }

    // Precargar solo las imágenes visibles inicialmente
    for (let i = 0; i < itemsToPreload; i++) {
      const index = i % testimonials.length
      const img = new Image()
      img.src = testimonials[index].image
    }
  }, [isClient])

  useEffect(() => {
    if (!isClient) return

    const handleResize = () => {
      setWindowWidth(window.innerWidth)
      setIsSmallScreen(window.innerWidth < 640)
    }

    // Set initial width
    handleResize()

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [isClient])

  useEffect(() => {
    if (!isClient) return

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
            setShowTestimonials(true)
            setTimeout(() => {
              setShowControls(true)
            }, 200)
          }, 400)
        } else {
          // Para pantallas pequeñas, mostrar todo sin animaciones
          setShowTitle(true)
          setShowTestimonials(true)
          setShowControls(true)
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
  }, [isVisible, isClient])

  useEffect(() => {
    if (!isClient) return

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
  }, [currentIndex, windowWidth, isClient])

  const handleImageLoad = (id: number) => {
    setLoadedImages((prev) => ({
      ...prev,
      [id]: true,
    }))
  }

  const nextSlide = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
    setTimeout(() => setIsAnimating(false), 400)
  }

  const prevSlide = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length)
    setTimeout(() => setIsAnimating(false), 400)
  }

  // Función para animar texto por palabras
  const AnimatedText = ({ text, isVisible, delay = 0, className = "" }) => {
    if (!isClient) {
      return <span className={className}>{text}</span>
    }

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

  // Si no estamos en el cliente, renderizar una versión simplificada
  if (!isClient) {
    return (
      <section className="home-section" ref={sectionRef}>
        <div className="content-container">
          <div className="section-header">
            <h2 className="section-title">Lo que dicen nuestros asociados</h2>
            <p className="section-subtitle">Más de 150 comercios ya confían en Red Futura para crecer sus negocios</p>
          </div>

          <div className="relative">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 content-gap">
              {testimonials.slice(0, 3).map((testimonial) => (
                <div key={testimonial.id} className="card-with-bg p-6 h-full flex flex-col">
                  <div className="flex items-center mb-4">
                    <div className="relative h-14 w-14 rounded-full overflow-hidden mr-4 border-2 border-redfutura-blue-light">
                      <OptimizedImage
                        src={testimonial.image}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                        containerClassName="h-full w-full"
                        priority={true}
                        sizes="56px"
                        quality={85}
                      />
                    </div>
                    <div>
                      <h3 className="font-semibold text-redfutura-blue-dark text-base">{testimonial.name}</h3>
                      <p className="text-sm text-redfutura-blue-dark">{testimonial.position}</p>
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
          </div>

          <div className="mt-8 md:mt-12 text-center">
            <CTAButton
              ctaType="testimonials_section"
              location="home_page"
              className="bg-redfutura-red hover:bg-redfutura-red-dark text-white font-medium py-3 px-8 rounded-md shadow-sm hover:shadow-lg transition-shadow duration-300"
            >
              Quiero sumarme a la red
            </CTAButton>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="home-section" ref={sectionRef}>
      <div className="content-container">
        {/* Título y subtítulo con espaciado consistente */}
        <div className="section-header overflow-hidden">
          <h2 className="section-title overflow-hidden">
            <AnimatedText text="Lo que dicen nuestros asociados" isVisible={showTitle} delay={0} />
          </h2>
          <p className="section-subtitle overflow-hidden">
            <AnimatedText
              text="Más de 150 comercios ya confían en Red Futura para crecer sus negocios"
              isVisible={showTitle}
              delay={300}
            />
          </p>
        </div>

        <div className="relative">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 content-gap">
            {/* Todos los testimonios aparecen al mismo tiempo */}
            {visibleTestimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`card-with-bg p-6 h-full flex flex-col shadow-none hover:shadow-md transition-shadow duration-300 overflow-hidden ${isSmallScreen ? "opacity-100" : ""}`}
                style={
                  !isSmallScreen
                    ? {
                        transform: showTestimonials ? "translateY(0)" : "translateY(4px)",
                        opacity: showTestimonials ? 1 : 0,
                        transition: "transform 0.4s ease-out, opacity 0.4s ease-out",
                        transitionDelay: "0ms",
                      }
                    : {}
                }
              >
                <div className="flex items-center mb-4">
                  <div className="relative h-14 w-14 rounded-full overflow-hidden mr-4 border-2 border-redfutura-blue-light">
                    <OptimizedImage
                      src={testimonial.image}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                      containerClassName="h-full w-full"
                      priority={index === 0} // Priorizar la primera imagen visible
                      onLoad={() => handleImageLoad(testimonial.id)}
                      sizes="56px" // Tamaño real del contenedor (14*4=56px)
                      quality={85} // Calidad ligeramente reducida para mejorar rendimiento
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold text-redfutura-blue-dark text-base overflow-hidden">
                      <AnimatedText text={testimonial.name} isVisible={showTestimonials} delay={100} />
                    </h3>
                    <p className="text-sm text-redfutura-blue-dark h-5 overflow-hidden">
                      <AnimatedText text={testimonial.position} isVisible={showTestimonials} delay={150} />
                    </p>
                  </div>
                </div>
                <p className="text-redfutura-blue-dark italic flex-grow overflow-hidden">
                  <AnimatedText text={testimonial.content} isVisible={showTestimonials} delay={200} />
                </p>
                <div className="mt-4 flex">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="h-5 w-5 text-yellow-400"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      style={
                        !isSmallScreen
                          ? {
                              opacity: showTestimonials ? 1 : 0,
                              transform: showTestimonials ? "scale(1)" : "scale(0.5)",
                              transition: "opacity 0.6s ease-out, transform 0.6s ease-out",
                              transitionDelay: `${300 + i * 30}ms`,
                            }
                          : {}
                      }
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-.118L2.98 8.72c-.783-.57-.38-1.81.588-.181h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Navigation buttons y controles aparecen después de los testimonios */}
          <div
            className={`${!isSmallScreen ? "transition-opacity duration-400 ease-out" : "opacity-100"} ${showControls ? "opacity-100" : "opacity-0"}`}
          >
            <button
              onClick={prevSlide}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-8 bg-white rounded-full p-2 shadow-sm hover:shadow-md focus:outline-none transition-shadow duration-300"
              aria-label="Testimonio anterior"
              disabled={isAnimating || !showControls}
            >
              <ChevronLeft className="h-6 w-6 text-redfutura-blue-dark" />
            </button>

            <button
              onClick={nextSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-8 bg-white rounded-full p-2 shadow-sm hover:shadow-md focus:outline-none transition-shadow duration-300"
              aria-label="Testimonio siguiente"
              disabled={isAnimating || !showControls}
            >
              <ChevronRight className="h-6 w-6 text-redfutura-blue-dark" />
            </button>

            {/* Indicators */}
            <div className="flex justify-center mt-8 md:mt-10 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    if (!isAnimating && showControls) {
                      setIsAnimating(true)
                      setCurrentIndex(index)
                      setTimeout(() => setIsAnimating(false), 400)
                    }
                  }}
                  className={`h-2 rounded-full transition-all duration-250 ${
                    index === currentIndex ? "w-8 bg-redfutura-blue-dark" : "w-2 bg-gray-300 hover:bg-gray-400"
                  }`}
                  aria-label={`Ir al testimonio ${index + 1}`}
                  style={
                    !isSmallScreen
                      ? {
                          opacity: showControls ? 1 : 0,
                          transform: showControls ? "translateY(0)" : "translateY(4px)",
                          transition: "opacity 0.4s ease-out, transform 0.4s ease-out",
                          transitionDelay: `${index * 30}ms`,
                        }
                      : {}
                  }
                />
              ))}
            </div>
          </div>
        </div>

        {/* CTA aparece al final */}
        <div
          className={`mt-8 md:mt-12 text-center ${!isSmallScreen ? "transform transition-all duration-400 ease-out" : "opacity-100"} ${
            showControls ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <CTAButton
            ctaType="testimonials_section"
            location="home_page"
            className="bg-redfutura-red hover:bg-redfutura-red-dark text-white font-medium py-3 px-8 rounded-md shadow-sm hover:shadow-lg transition-shadow duration-300"
          >
            Quiero sumarme a la red
          </CTAButton>
        </div>
      </div>
    </section>
  )
}
