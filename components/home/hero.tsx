"use client"

import Image from "next/image"
import { useContactModal } from "@/contexts/contact-modal-context"

export default function Hero() {
  const { openModal } = useContactModal()

  const handleContactClick = (e) => {
    e.preventDefault()
    openModal()
  }

  return (
    <section id="top" className="relative bg-redfutura-blue h-[90vh] min-h-[600px] max-h-[900px]">
      <div className="absolute inset-0 z-0">
        <Image
          src="/electronics-store-blurred.jpeg"
          alt="Tienda de electrónica"
          fill
          priority={true}
          quality={80}
          sizes="100vw"
          className="object-cover"
          placeholder="blur"
          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAoHBwkHBgoJCAkLCwoMDxkQDw4ODx4WFxIZJCAmJSMgIyIoLTkwKCo2KyIjMkQyNjs9QEBAJjBGS0U+Sjk/QD3/2wBDAQsLCw8NDx0QEB09KSMpPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT3/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAb/xAAhEAACAQIGAwAAAAAAAAAAAAABAgMABAUGERIhMUFRcf/EABQBAQAAAAAAAAAAAAAAAAAAAAD/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCZTWxuJbK3ubSSG4hkGUkTtWU9QQeRQUADP//Z"
        />
      </div>
      <div className="absolute inset-0 bg-redfutura-blue bg-opacity-75 z-10"></div>
      <div className="content-container relative z-20 h-full flex flex-col justify-center">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="max-w-2xl">
            {/* Título principal con la clase hero-title modificada */}
            <h1 className="hero-title mb-6 leading-tight">
              Potenciá tu negocio con la red de compras de mayor crecimiento en Argentina
            </h1>

            {/* Subtítulo con la nueva clase */}
            <p className="hero-subtitle">
              Red Futura conecta a más de 140 comercios con los principales proveedores de muebles, electronica, y
              artículos para el hogar!
            </p>

            {/* Botón CTA actualizado con el nuevo estilo */}
            <div className="mt-8">
              <a
                href="#"
                onClick={handleContactClick}
                className="bg-gradient-to-r from-redfutura-red to-redfutura-red-bright hover:from-redfutura-red-dark hover:to-redfutura-red text-white font-medium py-3 px-8 !rounded-md shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 inline-block"
              >
                Agenda una llamada gratis
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
