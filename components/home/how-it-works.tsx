"use client"

import { UserPlus, Search, ShieldCheck, Phone } from "lucide-react"
import { useContactModal } from "@/contexts/contact-modal-context"

export default function HowItWorks() {
  const { openModal } = useContactModal()

  return (
    <section className="py-12 home-section">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          {/* Título con el azul oscuro del logo */}
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-redfutura-blue-dark">Cómo funciona Red Futura</h2>
          <p className="text-redfutura-blue-dark max-w-3xl mx-auto">
            Unirse a nuestra red es simple y los beneficios son inmediatos
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Paso 1 */}
            <div className="flex flex-col items-center text-center group">
              <div className="relative mb-8">
                <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mb-2 shadow-md group-hover:shadow-lg transition-all">
                  <Phone className="w-7 h-7 text-redfutura-red" />
                </div>
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-white border-2 border-redfutura-red text-redfutura-red flex items-center justify-center font-bold text-sm">
                  1
                </div>
              </div>
              <h3 className="text-lg font-bold mb-2 text-redfutura-blue-dark">Contactanos</h3>
              <p className="text-redfutura-blue-dark text-sm">
                Completá el formulario de contacto y nos comunicaremos con vos para conocer tu negocio y explicarte cómo
                funciona la red.
              </p>
            </div>

            {/* Paso 2 */}
            <div className="flex flex-col items-center text-center group">
              <div className="relative mb-8">
                <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mb-2 shadow-md group-hover:shadow-lg transition-all">
                  <UserPlus className="w-7 h-7 text-redfutura-red" />
                </div>
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-white border-2 border-redfutura-red text-redfutura-red flex items-center justify-center font-bold text-sm">
                  2
                </div>
              </div>
              <h3 className="text-lg font-bold mb-2 text-redfutura-blue-dark">Asociate</h3>
              <p className="text-redfutura-blue-dark text-sm">
                Una vez que decidas unirte, te daremos acceso a nuestra plataforma y te presentaremos a los proveedores
                que necesites.
              </p>
            </div>

            {/* Paso 3 */}
            <div className="flex flex-col items-center text-center group">
              <div className="relative mb-8">
                <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mb-2 shadow-md group-hover:shadow-lg transition-all">
                  <Search className="w-7 h-7 text-redfutura-red" />
                </div>
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-white border-2 border-redfutura-red text-redfutura-red flex items-center justify-center font-bold text-sm">
                  3
                </div>
              </div>
              <h3 className="text-lg font-bold mb-2 text-redfutura-blue-dark">Comprá</h3>
              <p className="text-redfutura-blue-dark text-sm">
                Accedé a precios mayoristas, descuentos exclusivos y condiciones especiales de pago con los principales
                proveedores.
              </p>
            </div>

            {/* Paso 4 */}
            <div className="flex flex-col items-center text-center group">
              <div className="relative mb-8">
                <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mb-2 shadow-md group-hover:shadow-lg transition-all">
                  <ShieldCheck className="w-7 h-7 text-redfutura-red" />
                </div>
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-white border-2 border-redfutura-red text-redfutura-red flex items-center justify-center font-bold text-sm">
                  4
                </div>
              </div>
              <h3 className="text-lg font-bold mb-2 text-redfutura-blue-dark">Crecé</h3>
              <p className="text-redfutura-blue-dark text-sm">
                Mejorá tus márgenes, ampliá tu catálogo y aprovechá el respaldo de una red con más de 30 años de
                experiencia.
              </p>
            </div>
          </div>

          {/* CTA Button - Actualizado */}
          <div className="mt-12 text-center">
            <button
              onClick={openModal}
              className="bg-redfutura-red hover:bg-redfutura-red-dark text-white font-medium py-3 px-10 rounded-md shadow-md hover:shadow-lg transition-all"
            >
              Quiero mejorar mis márgenes
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
