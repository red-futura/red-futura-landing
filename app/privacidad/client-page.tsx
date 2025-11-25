"use client"

import { useEffect } from "react"
import { animateOnScroll } from "@/utils/animation-utils"

export default function PrivacidadClientPage() {
  useEffect(() => {
    window.scrollTo(0, 0)

    const cleanup = animateOnScroll(".privacy-animate", "reveal active", 20, true)
    return () => {
      cleanup()
    }
  }, [])

  return (
    <main className="min-h-screen bg-white">
      <div className="content-container py-16 md:py-24">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-redfutura-blue mb-8 privacy-animate">
            Política de Privacidad
          </h1>

          <div className="prose prose-lg max-w-none space-y-8 text-gray-700">
            <section className="privacy-animate">
              <p className="text-sm text-gray-500 mb-6">
                Última actualización: {new Date().toLocaleDateString("es-AR")}
              </p>
              <p>
                En Red Futura, nos comprometemos a proteger la privacidad y seguridad de la información personal de
                nuestros usuarios, comercios integrantes y proveedores. Esta Política de Privacidad describe cómo
                recopilamos, usamos, compartimos y protegemos tu información.
              </p>
            </section>

            <section className="privacy-animate">
              <h2 className="text-2xl font-semibold text-redfutura-blue mb-4">1. Información que Recopilamos</h2>
              <p className="mb-4">
                Recopilamos diferentes tipos de información para proporcionar y mejorar nuestros servicios:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Información de contacto:</strong> nombre, dirección de correo electrónico, número de teléfono,
                  dirección física del comercio
                </li>
                <li>
                  <strong>Información del comercio:</strong> nombre del negocio, tipo de comercio, ubicación,
                  información fiscal (CUIT, condición fiscal)
                </li>
                <li>
                  <strong>Información técnica:</strong> dirección IP, tipo de navegador, páginas visitadas, tiempo de
                  acceso
                </li>
                <li>
                  <strong>Información de uso:</strong> productos consultados, interacciones con el sitio web
                </li>
              </ul>
            </section>

            <section className="privacy-animate">
              <h2 className="text-2xl font-semibold text-redfutura-blue mb-4">2. Cómo Utilizamos tu Información</h2>
              <p className="mb-4">Utilizamos la información recopilada para:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Procesar solicitudes de información y consultas</li>
                <li>Evaluar solicitudes de adhesión a Red Futura</li>
                <li>Comunicar información sobre productos, servicios y promociones</li>
                <li>Mejorar nuestro sitio web y servicios</li>
                <li>Realizar análisis estadísticos y de mercado</li>
                <li>Cumplir con obligaciones legales y regulatorias</li>
                <li>Proteger nuestros derechos y propiedad</li>
              </ul>
            </section>

            <section className="privacy-animate">
              <h2 className="text-2xl font-semibold text-redfutura-blue mb-4">3. Base Legal para el Tratamiento</h2>
              <p className="mb-4">Tratamos tu información personal bajo las siguientes bases legales:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Consentimiento:</strong> cuando nos has dado tu consentimiento expreso para procesar tu
                  información
                </li>
                <li>
                  <strong>Ejecución de contrato:</strong> cuando el procesamiento es necesario para cumplir con nuestras
                  obligaciones contractuales
                </li>
                <li>
                  <strong>Interés legítimo:</strong> para mejorar nuestros servicios y comunicarnos contigo sobre
                  asuntos relevantes
                </li>
                <li>
                  <strong>Cumplimiento legal:</strong> cuando estamos obligados por ley a procesar cierta información
                </li>
              </ul>
            </section>

            <section className="privacy-animate">
              <h2 className="text-2xl font-semibold text-redfutura-blue mb-4">4. Compartir Información</h2>
              <p className="mb-4">No vendemos tu información personal. Podemos compartir tu información con:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Proveedores de servicios:</strong> empresas que nos ayudan a operar nuestro negocio (servicios
                  de hosting, análisis, email marketing)
                </li>
                <li>
                  <strong>Comercios y proveedores de la red:</strong> cuando sea necesario para facilitar relaciones
                  comerciales
                </li>
                <li>
                  <strong>Autoridades:</strong> cuando sea requerido por ley o para proteger nuestros derechos
                </li>
              </ul>
            </section>

            <section className="privacy-animate">
              <h2 className="text-2xl font-semibold text-redfutura-blue mb-4">5. Cookies y Tecnologías Similares</h2>
              <p>
                Utilizamos cookies y tecnologías similares para mejorar tu experiencia en nuestro sitio web. Las cookies
                son pequeños archivos de texto que se almacenan en tu dispositivo. Utilizamos:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>
                  <strong>Cookies esenciales:</strong> necesarias para el funcionamiento básico del sitio
                </li>
                <li>
                  <strong>Cookies analíticas:</strong> para entender cómo los usuarios interactúan con nuestro sitio
                  (Google Analytics)
                </li>
                <li>
                  <strong>Cookies de marketing:</strong> para mostrar contenido relevante y medir la efectividad de
                  nuestras campañas (Google Ads, Meta Pixel)
                </li>
              </ul>
              <p className="mt-4">
                Puedes configurar tu navegador para rechazar cookies, aunque esto puede afectar la funcionalidad del
                sitio.
              </p>
            </section>

            <section className="privacy-animate">
              <h2 className="text-2xl font-semibold text-redfutura-blue mb-4">6. Seguridad de la Información</h2>
              <p>
                Implementamos medidas de seguridad técnicas, administrativas y físicas para proteger tu información
                personal contra acceso no autorizado, alteración, divulgación o destrucción. Sin embargo, ningún método
                de transmisión por Internet o almacenamiento electrónico es 100% seguro.
              </p>
            </section>

            <section className="privacy-animate">
              <h2 className="text-2xl font-semibold text-redfutura-blue mb-4">7. Retención de Datos</h2>
              <p>
                Conservamos tu información personal durante el tiempo necesario para cumplir con los propósitos
                descritos en esta política, a menos que la ley requiera o permita un período de retención más largo. Los
                criterios para determinar nuestros períodos de retención incluyen:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>El tiempo durante el cual mantenemos una relación comercial contigo</li>
                <li>Obligaciones legales que requieren que conservemos datos</li>
                <li>Recomendaciones de buenas prácticas y estándares de la industria</li>
              </ul>
            </section>

            <section className="privacy-animate">
              <h2 className="text-2xl font-semibold text-redfutura-blue mb-4">8. Tus Derechos</h2>
              <p className="mb-4">
                De acuerdo con la Ley de Protección de Datos Personales de Argentina (Ley 25.326), tienes derecho a:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Acceso:</strong> solicitar información sobre los datos personales que tenemos sobre ti
                </li>
                <li>
                  <strong>Rectificación:</strong> solicitar la corrección de datos inexactos o incompletos
                </li>
                <li>
                  <strong>Supresión:</strong> solicitar la eliminación de tus datos personales
                </li>
                <li>
                  <strong>Oposición:</strong> oponerte al procesamiento de tus datos personales
                </li>
                <li>
                  <strong>Portabilidad:</strong> solicitar una copia de tus datos en un formato estructurado
                </li>
                <li>
                  <strong>Revocación del consentimiento:</strong> retirar tu consentimiento en cualquier momento
                </li>
              </ul>
              <p className="mt-4">Para ejercer estos derechos, contáctanos a través de jorge@red-futura.com</p>
            </section>

            <section className="privacy-animate">
              <h2 className="text-2xl font-semibold text-redfutura-blue mb-4">9. Menores de Edad</h2>
              <p>
                Nuestro sitio web y servicios están dirigidos a empresas y comercios. No recopilamos intencionalmente
                información de menores de 18 años. Si descubrimos que hemos recopilado información personal de un menor
                sin el consentimiento de los padres, eliminaremos esa información.
              </p>
            </section>

            <section className="privacy-animate">
              <h2 className="text-2xl font-semibold text-redfutura-blue mb-4">10. Enlaces a Terceros</h2>
              <p>
                Nuestro sitio web puede contener enlaces a sitios web de terceros. No somos responsables de las
                prácticas de privacidad de estos sitios. Te recomendamos leer las políticas de privacidad de cada sitio
                que visites.
              </p>
            </section>

            <section className="privacy-animate">
              <h2 className="text-2xl font-semibold text-redfutura-blue mb-4">
                11. Cambios a esta Política de Privacidad
              </h2>
              <p>
                Podemos actualizar esta Política de Privacidad ocasionalmente para reflejar cambios en nuestras
                prácticas o por razones operativas, legales o regulatorias. Te notificaremos sobre cambios
                significativos publicando la nueva política en nuestro sitio web con una fecha de "última actualización"
                revisada.
              </p>
            </section>

            <section className="privacy-animate">
              <h2 className="text-2xl font-semibold text-redfutura-blue mb-4">12. Contacto</h2>
              <p className="mb-4">
                Si tienes preguntas, inquietudes o solicitudes relacionadas con esta Política de Privacidad o el manejo
                de tu información personal, contáctanos:
              </p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="font-semibold text-redfutura-blue mb-2">Red Futura</p>
                <p>La Pampa 2326, Buenos Aires, Argentina</p>
                <p>Email: jorge@red-futura.com</p>
                <p>Teléfono: +54 9 11 4980-4006</p>
              </div>
            </section>

            <section className="privacy-animate">
              <h2 className="text-2xl font-semibold text-redfutura-blue mb-4">13. Autoridad de Control</h2>
              <p>
                Si consideras que tus derechos no han sido respetados, puedes presentar una reclamación ante la Agencia
                de Acceso a la Información Pública (AAIP), la autoridad de control en materia de protección de datos
                personales en Argentina.
              </p>
              <div className="bg-gray-50 p-6 rounded-lg mt-4">
                <p className="font-semibold mb-2">Agencia de Acceso a la Información Pública</p>
                <p>Web: www.argentina.gob.ar/aaip</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  )
}
