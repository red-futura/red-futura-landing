"use client"

import Image from "next/image"
import { useRouter } from "next/navigation"
import { useContactModal } from "@/contexts/contact-modal-context"

export default function Hero() {
  const router = useRouter()
  const { openModal } = useContactModal()

  const handleContactClick = (e) => {
    e.preventDefault()
    openModal()
  }

  return (
    <section
      id="top"
      className="relative bg-redfutura-blue"
      style={{ height: "90vh", minHeight: "600px", maxHeight: "900px" }}
    >
      <div className="absolute inset-0 z-0">
        <Image
          src="/electronics-store-blurred.jpeg"
          alt="Tienda de electrónica"
          fill
          priority={true} // Asegura que esta imagen cargue primero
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
            {/* Título principal */}
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight">
              Potenciá tu negocio con la red de compras de mayor crecimiento en Argentina
            </h1>

            {/* Subtítulo */}
            <p className="text-base md:text-lg text-white mb-8 opacity-90">
              Red Futura conecta a más de 140 comercios con los principales proveedores de muebles, electronica, y
              artículos para el hogar!
            </p>

            {/* Botón CTA */}
            <div>
              <a
                href="#"
                onClick={handleContactClick}
                className="bg-redfutura-red-bright hover:bg-redfutura-red text-white font-medium py-3 px-8 rounded-md shadow-lg hover:shadow-xl transition-all inline-block"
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
