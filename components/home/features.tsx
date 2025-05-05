"use client"

import Link from "next/link"
import { Users, ShoppingBag, HeadphonesIcon } from "lucide-react"
import { useContactModal } from "@/contexts/contact-modal-context"

export default function Features() {
  const { openModal } = useContactModal()

  return (
    <section className="py-12 home-section">
      <div className="content-container">
        {/* Título principal con el azul oscuro del logo */}
        <h2 className="text-center text-3xl md:text-4xl font-bold mb-4 text-redfutura-blue-dark">
          Compra al Mejor Precio en bazar, muebles y hogar
        </h2>
        <p className="text-center text-lg mb-16 max-w-3xl mx-auto text-redfutura-blue-dark">
          Obtené acceso a listas de precio en tiempo real
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Beneficio 1 */}
          <div className="card-with-bg p-8 transform transition-transform hover:scale-105 flex flex-col h-full">
            <div className="flex justify-center mb-6">
              <div className="bg-redfutura-blue-dark rounded-full p-3">
                <Users className="h-10 w-10 text-white" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-center mb-6 h-auto flex items-center justify-center text-redfutura-blue-dark">
              Junta fuerzas con más de 140 socios integrantes
            </h3>
            <p className="text-redfutura-blue-dark text-center mb-6 flex-grow">
              Obtené un mayor poder de negociación y mejora tus márgenes con compras grupales e importaciones directas!
            </p>
            <div className="text-center mt-auto pt-4">
              <Link
                href="/integrantes"
                className="text-redfutura-red hover:text-red-700 font-medium text-sm inline-flex items-center"
              >
                Conoce a nuestros integrantes
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 ml-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Beneficio 2 */}
          <div className="card-with-bg p-8 transform transition-transform hover:scale-105 flex flex-col h-full">
            <div className="flex justify-center mb-6">
              <div className="bg-redfutura-blue-dark rounded-full p-3">
                <ShoppingBag className="h-10 w-10 text-white" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-center mb-6 h-auto flex items-center justify-center text-redfutura-blue-dark">
              Acceso a los principales proveedores de Argentina
            </h3>
            <p className="text-redfutura-blue-dark text-center mb-6 flex-grow">
              Gestionamos la apertura de cuentas por vos y te ayudamos a resolver las gestiones comerciales.
            </p>
            <div className="text-center mt-auto pt-4">
              <Link
                href="/proveedores"
                className="text-redfutura-red hover:text-red-700 font-medium text-sm inline-flex items-center"
              >
                Conoce a nuestros proveedores
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 ml-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Beneficio 3 */}
          <div className="card-with-bg p-8 transform transition-transform hover:scale-105 flex flex-col h-full">
            <div className="flex justify-center mb-6">
              <div className="bg-redfutura-blue-dark rounded-full p-3">
                <HeadphonesIcon className="h-10 w-10 text-white" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-center mb-6 h-auto flex items-center justify-center text-redfutura-blue-dark">
              Te brindamos asesoramiento personalizado
            </h3>
            <p className="text-redfutura-blue-dark text-center mb-6 flex-grow">
              Contamos con profesionales en economía, contaduría y marketing, y el respaldo de una red con 30 años de
              experiencia!
            </p>
            <div className="text-center mt-auto pt-4">
              <button
                onClick={openModal}
                className="text-redfutura-red hover:text-red-700 font-medium text-sm inline-flex items-center"
              >
                Contactanos
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 ml-1"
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
