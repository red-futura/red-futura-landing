"use client"

import { Building2, Target } from "lucide-react"
import Link from "next/link"

export default function About() {
  return (
    <section className="py-12 home-section">
      <div className="content-container">
        {/* Título con el azul oscuro del logo */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-redfutura-blue-dark">Conoce Red Futura</h2>
        <p className="text-lg text-redfutura-blue-dark text-center mb-16 max-w-3xl mx-auto">
          Somos la Red de Compras de mayor crecimiento en los últimos años
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="card-with-bg p-8 flex flex-col h-full">
            <div className="flex items-center mb-6">
              <div className="bg-redfutura-blue-dark rounded-full p-3 mr-4">
                <Building2 className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-redfutura-blue-dark">Quiénes Somos</h3>
            </div>
            <div className="flex-grow">
              <p className="text-redfutura-blue-dark mb-4">
                Red Futura nació en enero de 2019 con la misión de facilitar el proceso de compra para pequeñas y
                medianas empresas dedicadas a la venta de artículos para el hogar, muebles y tecnología.
              </p>
              <p className="text-redfutura-blue-dark mb-4">
                Hoy estamos conformados por más de 140 integrantes distribuidos en +20 provincias, todos ellos comercios
                atendidos por sus propios dueños, lo que les otorga un valor agregado único.
              </p>
              <p className="text-redfutura-blue-dark mb-4">
                Nuestra red cuenta con profesionales en economía, contaduría y administración de empresas, ofreciendo un
                asesoramiento directo y personalizado en todas las áreas que hacen a tu negocio.
              </p>
            </div>
            <div className="mt-6">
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

          <div className="card-with-bg p-8 flex flex-col h-full">
            <div className="flex items-center mb-6">
              <div className="bg-redfutura-blue-dark rounded-full p-3 mr-4">
                <Target className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-redfutura-blue-dark">Nuestra Misión</h3>
            </div>
            <div className="flex-grow">
              <p className="text-redfutura-blue-dark mb-4">
                En Red Futura, nuestro objetivo es ofrecer a nuestros miembros las mejores oportunidades comerciales,
                con acceso a ofertas exclusivas que normalmente no son accesibles y que solo se comercializan en la
                capital.
              </p>
              <p className="text-redfutura-blue-dark mb-4">
                Facilitamos la compra directa con fabricantes nacionales e internacionales, evitando intermediarios.
                Brindamos apoyo en la búsqueda de nuevos negocios, proveedores y oportunidades de compra.
              </p>
              <p className="text-redfutura-blue-dark mb-4">
                Esta unión nos permite concentrar fuerzas, reducir costos y mejorar la rentabilidad de los comercios que
                forman parte de Red Futura, permitiéndoles competir en primera!
              </p>
            </div>
            <div className="mt-6">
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
        </div>
      </div>
    </section>
  )
}
