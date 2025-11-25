"use client"

import { useEffect } from "react"
import { animateOnScroll } from "@/utils/animation-utils"
import Link from "next/link"

export default function TerminosClientPage() {
  useEffect(() => {
    window.scrollTo(0, 0)

    const cleanup = animateOnScroll(".terms-animate", "reveal active", 20, true)
    return () => {
      cleanup()
    }
  }, [])

  return (
    <main className="min-h-screen bg-white">
      <div className="content-container py-16 md:py-24">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-redfutura-blue mb-8 terms-animate">
            Términos y Condiciones
          </h1>

          <div className="prose prose-lg max-w-none space-y-8 text-gray-700">
            <section className="terms-animate">
              <p className="text-sm text-gray-500 mb-6">
                Última actualización: {new Date().toLocaleDateString("es-AR")}
              </p>
              <p>
                Bienvenido a Red Futura. Estos Términos y Condiciones rigen el uso de nuestro sitio web y los servicios
                que ofrecemos. Al acceder y utilizar este sitio, aceptas estar sujeto a estos términos. Si no estás de
                acuerdo con alguna parte de estos términos, no debes usar nuestro sitio web.
              </p>
            </section>

            <section className="terms-animate">
              <h2 className="text-2xl font-semibold text-redfutura-blue mb-4">1. Definiciones</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>"Red Futura"</strong> o <strong>"nosotros"</strong> se refiere al grupo de compras Red Futura
                </li>
                <li>
                  <strong>"Usuario"</strong> o <strong>"tú"</strong> se refiere a cualquier persona que accede y utiliza
                  nuestro sitio web
                </li>
                <li>
                  <strong>"Integrante"</strong> se refiere a los comercios que forman parte de Red Futura
                </li>
                <li>
                  <strong>"Proveedor"</strong> se refiere a las empresas que suministran productos a través de Red
                  Futura
                </li>
                <li>
                  <strong>"Sitio web"</strong> se refiere a www.red-futura.com y todos sus subdominios
                </li>
              </ul>
            </section>

            <section className="terms-animate">
              <h2 className="text-2xl font-semibold text-redfutura-blue mb-4">2. Naturaleza del Servicio</h2>
              <p className="mb-4">Red Futura es un grupo de compras que:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Agrupa comercios de electrónica, muebles y artículos para el hogar en Argentina</li>
                <li>Facilita el acceso a productos y condiciones comerciales ventajosas para sus integrantes</li>
                <li>Proporciona información sobre productos, proveedores y comercios integrantes</li>
                <li>Conecta comercios interesados con nuestra red</li>
              </ul>
              <p className="mt-4">
                Este sitio web tiene fines informativos y de promoción. No realizamos ventas directas al consumidor
                final a través de este sitio.
              </p>
            </section>

            <section className="terms-animate">
              <h2 className="text-2xl font-semibold text-redfutura-blue mb-4">3. Uso Aceptable del Sitio</h2>
              <p className="mb-4">Al utilizar nuestro sitio web, te comprometes a:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Proporcionar información veraz, precisa y completa en los formularios</li>
                <li>No utilizar el sitio para fines ilegales o no autorizados</li>
                <li>No intentar acceder a áreas restringidas del sitio</li>
                <li>No transmitir virus, malware o código malicioso</li>
                <li>No hacer uso indebido de los datos de contacto proporcionados</li>
                <li>No realizar ingeniería inversa, descompilar o desensamblar el sitio</li>
                <li>No copiar, reproducir o distribuir contenido del sitio sin autorización</li>
              </ul>
            </section>

            <section className="terms-animate">
              <h2 className="text-2xl font-semibold text-redfutura-blue mb-4">4. Proceso de Adhesión</h2>
              <p className="mb-4">Para comercios interesados en formar parte de Red Futura:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Deben completar el formulario de contacto con información veraz sobre su comercio</li>
                <li>Red Futura evaluará la solicitud según criterios internos</li>
                <li>La adhesión está sujeta a aprobación y no está garantizada</li>
                <li>Red Futura se reserva el derecho de aceptar o rechazar solicitudes a su discreción</li>
                <li>Los términos comerciales específicos se negociarán individualmente con cada comercio aprobado</li>
              </ul>
            </section>

            <section className="terms-animate">
              <h2 className="text-2xl font-semibold text-redfutura-blue mb-4">5. Información del Sitio</h2>
              <p className="mb-4">
                Nos esforzamos por mantener la información del sitio web precisa y actualizada, sin embargo:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>La información sobre productos, precios y disponibilidad es referencial</li>
                <li>Los productos mostrados pueden no estar disponibles en todos los comercios integrantes</li>
                <li>Las imágenes de productos son ilustrativas y pueden no reflejar el producto exacto</li>
                <li>Los precios y condiciones comerciales son acordados entre integrantes y proveedores</li>
                <li>No garantizamos la exactitud, integridad o actualidad de toda la información</li>
              </ul>
            </section>

            <section className="terms-animate">
              <h2 className="text-2xl font-semibold text-redfutura-blue mb-4">6. Propiedad Intelectual</h2>
              <p className="mb-4">Todo el contenido del sitio web, incluyendo pero no limitado a:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Textos, imágenes, gráficos, logos y diseños</li>
                <li>Código fuente, estructura y organización del sitio</li>
                <li>Marcas comerciales y nombres comerciales</li>
                <li>Bases de datos y compilaciones de información</li>
              </ul>
              <p className="mt-4">
                Están protegidos por derechos de autor y otras leyes de propiedad intelectual. Estos derechos pertenecen
                a Red Futura o a sus licenciantes. Queda prohibida la reproducción, distribución o modificación del
                contenido sin autorización expresa.
              </p>
              <p className="mt-4">
                Las marcas de proveedores y fabricantes mostradas en el sitio son propiedad de sus respectivos dueños y
                se utilizan únicamente con fines informativos.
              </p>
            </section>

            <section className="terms-animate">
              <h2 className="text-2xl font-semibold text-redfutura-blue mb-4">7. Enlaces a Terceros</h2>
              <p>
                Nuestro sitio web puede contener enlaces a sitios web de terceros (proveedores, integrantes, redes
                sociales). Estos enlaces se proporcionan únicamente para tu conveniencia. No tenemos control sobre el
                contenido de estos sitios y no somos responsables de:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>El contenido, políticas o prácticas de sitios de terceros</li>
                <li>Daños o pérdidas causados por el uso de sitios de terceros</li>
                <li>La disponibilidad o funcionamiento de sitios de terceros</li>
              </ul>
            </section>

            <section className="terms-animate">
              <h2 className="text-2xl font-semibold text-redfutura-blue mb-4">8. Privacidad y Protección de Datos</h2>
              <p>
                El uso de información personal está regido por nuestra{" "}
                <Link href="/privacidad" className="text-redfutura-red hover:underline">
                  Política de Privacidad
                </Link>
                . Al utilizar nuestro sitio web, aceptas la recopilación y uso de información según lo descrito en dicha
                política. Te recomendamos leer la Política de Privacidad para comprender cómo manejamos tu información.
              </p>
            </section>

            <section className="terms-animate">
              <h2 className="text-2xl font-semibold text-redfutura-blue mb-4">9. Limitación de Responsabilidad</h2>
              <p className="mb-4">En la máxima medida permitida por la ley:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  Red Futura no será responsable de daños directos, indirectos, incidentales, especiales o consecuentes
                </li>
                <li>No garantizamos que el sitio esté libre de errores, virus o componentes dañinos</li>
                <li>No garantizamos la disponibilidad ininterrumpida del sitio web</li>
                <li>No somos responsables de las transacciones entre integrantes y sus clientes</li>
                <li>No somos responsables de la calidad, disponibilidad o entrega de productos</li>
                <li>
                  Cada integrante es responsable independiente de sus operaciones comerciales y relaciones con clientes
                </li>
              </ul>
            </section>

            <section className="terms-animate">
              <h2 className="text-2xl font-semibold text-redfutura-blue mb-4">10. Indemnización</h2>
              <p>
                Aceptas indemnizar, defender y mantener indemne a Red Futura, sus directores, empleados y agentes de
                cualquier reclamo, daño, pérdida, responsabilidad y gasto (incluyendo honorarios legales) que surjan de:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>Tu uso del sitio web</li>
                <li>Tu violación de estos Términos y Condiciones</li>
                <li>Tu violación de derechos de terceros</li>
                <li>Información falsa o engañosa proporcionada por ti</li>
              </ul>
            </section>

            <section className="terms-animate">
              <h2 className="text-2xl font-semibold text-redfutura-blue mb-4">11. Modificaciones del Servicio</h2>
              <p>
                Nos reservamos el derecho de modificar, suspender o discontinuar cualquier aspecto del sitio web en
                cualquier momento, incluyendo:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>Contenido y características del sitio</li>
                <li>Disponibilidad del sitio o cualquier funcionalidad</li>
                <li>Requisitos de uso o acceso</li>
              </ul>
              <p className="mt-4">
                No seremos responsables ante ti o terceros por cualquier modificación, suspensión o discontinuación del
                servicio.
              </p>
            </section>

            <section className="terms-animate">
              <h2 className="text-2xl font-semibold text-redfutura-blue mb-4">12. Modificaciones de los Términos</h2>
              <p>
                Podemos actualizar estos Términos y Condiciones en cualquier momento. Los cambios entrarán en vigor
                inmediatamente después de su publicación en el sitio web. Tu uso continuado del sitio después de la
                publicación de cambios constituye tu aceptación de los términos modificados. Es tu responsabilidad
                revisar estos términos periódicamente.
              </p>
            </section>

            <section className="terms-animate">
              <h2 className="text-2xl font-semibold text-redfutura-blue mb-4">13. Terminación</h2>
              <p>
                Podemos terminar o suspender tu acceso al sitio web inmediatamente, sin previo aviso, por cualquier
                razón, incluyendo pero no limitado a:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>Violación de estos Términos y Condiciones</li>
                <li>Comportamiento fraudulento o ilegal</li>
                <li>Solicitud de autoridades competentes</li>
                <li>Razones técnicas o de seguridad</li>
              </ul>
            </section>

            <section className="terms-animate">
              <h2 className="text-2xl font-semibold text-redfutura-blue mb-4">14. Ley Aplicable y Jurisdicción</h2>
              <p>
                Estos Términos y Condiciones se regirán e interpretarán de acuerdo con las leyes de la República
                Argentina. Cualquier disputa que surja en relación con estos términos estará sujeta a la jurisdicción
                exclusiva de los tribunales de la Ciudad Autónoma de Buenos Aires, Argentina.
              </p>
            </section>

            <section className="terms-animate">
              <h2 className="text-2xl font-semibold text-redfutura-blue mb-4">15. Divisibilidad</h2>
              <p>
                Si alguna disposición de estos términos se considera inválida, ilegal o inaplicable, dicha disposición
                será limitada o eliminada en la medida mínima necesaria, y las disposiciones restantes continuarán en
                pleno vigor y efecto.
              </p>
            </section>

            <section className="terms-animate">
              <h2 className="text-2xl font-semibold text-redfutura-blue mb-4">16. Acuerdo Completo</h2>
              <p>
                Estos Términos y Condiciones, junto con nuestra Política de Privacidad, constituyen el acuerdo completo
                entre tú y Red Futura con respecto al uso de nuestro sitio web, y reemplazan todos los acuerdos previos
                o contemporáneos.
              </p>
            </section>

            <section className="terms-animate">
              <h2 className="text-2xl font-semibold text-redfutura-blue mb-4">17. Contacto</h2>
              <p className="mb-4">Si tienes preguntas o inquietudes sobre estos Términos y Condiciones, contáctanos:</p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="font-semibold text-redfutura-blue mb-2">Red Futura</p>
                <p>La Pampa 2326, Buenos Aires, Argentina</p>
                <p>Email: jorge@red-futura.com</p>
                <p>Teléfono: +54 9 11 4980-4006</p>
              </div>
            </section>

            <section className="terms-animate">
              <p className="text-sm text-gray-500 mt-8 pt-8 border-t border-gray-200">
                Al utilizar nuestro sitio web, confirmas que has leído, entendido y aceptado estos Términos y
                Condiciones.
              </p>
            </section>
          </div>
        </div>
      </div>
    </main>
  )
}
