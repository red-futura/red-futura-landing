"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { Linkedin, Instagram, MapPin, Phone, Mail } from "lucide-react"
import { scrollToSection } from "@/utils/scroll-utils"
import { useContactModal } from "@/contexts/contact-modal-context"
import { getProductCategories } from "@/utils/product-categories"
import { useEffect } from "react"
import { animateOnScroll } from "@/utils/animation-utils"

export default function Footer() {
  const { openModal } = useContactModal()
  const router = useRouter()
  // Obtener las categorías de productos (sin "Ver todos")
  const productCategories = getProductCategories()

  useEffect(() => {
    // Inicializar animaciones basadas en scroll
    const cleanup = animateOnScroll(".footer-animate", "reveal active", 20, true)

    return () => {
      cleanup()
    }
  }, [])

  const handleContactClick = (e) => {
    e.preventDefault()
    openModal()
  }

  // Función para manejar el clic en una categoría de producto
  const handleCategoryClick = (e, slug) => {
    e.preventDefault()

    // Si estamos en la página de productos, desplazarse a la sección
    if (window.location.pathname === "/productos") {
      scrollToSection(slug)
      return
    }

    // Si no estamos en la página de productos, navegar a ella
    router.push(`/productos#${slug}`)
  }

  return (
    <footer>
      <div className="w-full h-px bg-gray-300"></div>
      <div className="bg-gray-50">
        <div className="content-container footer-spacing">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="footer-animate">
              <Link href="/" className="inline-block select-none cursor-pointer" aria-label="Red Futura - Ir al inicio">
                <h3 className="text-2xl font-bold mb-2 pointer-events-none">
                  <span className="text-redfutura-blue">Red</span>
                  <span className="text-redfutura-red">Futura</span>
                </h3>
              </Link>
              <p className="text-sm text-gray-600 mb-6">Sigamos creciendo juntos</p>
              <div className="flex space-x-4 mb-6">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-500 hover:text-redfutura-red transition-colors transform hover:scale-110"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-500 hover:text-redfutura-red transition-colors transform hover:scale-110"
                >
                  <Instagram className="h-5 w-5" />
                </a>
              </div>
            </div>

            <div className="footer-animate">
              <h3 className="font-semibold text-lg mb-4 text-redfutura-blue">Empresa</h3>
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/"
                    className="text-gray-600 hover:text-redfutura-red text-sm group inline-flex items-center"
                  >
                    <span className="transform transition-transform group-hover:translate-x-1">Home</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/integrantes"
                    className="text-gray-600 hover:text-redfutura-red text-sm group inline-flex items-center"
                  >
                    <span className="transform transition-transform group-hover:translate-x-1">Integrantes</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/proveedores"
                    className="text-gray-600 hover:text-redfutura-red text-sm group inline-flex items-center"
                  >
                    <span className="transform transition-transform group-hover:translate-x-1">Proveedores</span>
                  </Link>
                </li>
              </ul>
            </div>

            <div className="footer-animate">
              <h3 className="font-semibold text-lg mb-4 text-redfutura-blue">Productos</h3>
              <ul className="space-y-2">
                {/* Usar las categorías de productos de la fuente centralizada */}
                {productCategories.map((category, index) => (
                  <li key={index}>
                    <Link
                      href={`/productos#${category.slug}`}
                      className="text-gray-600 hover:text-redfutura-red text-sm group inline-flex items-center"
                      onClick={(e) => handleCategoryClick(e, category.slug)}
                    >
                      <span className="transform transition-transform group-hover:translate-x-1">{category.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-animate">
              <h3 className="font-semibold text-lg mb-4 text-redfutura-blue">Contacto</h3>
              <div className="space-y-3">
                <div className="flex items-start group">
                  <MapPin className="h-5 w-5 text-redfutura-red mr-2 mt-0.5 transform transition-transform group-hover:scale-110" />
                  <span className="text-sm text-gray-600">La Pampa 2326, Buenos Aires</span>
                </div>
                <div className="flex items-start group">
                  <Phone className="h-5 w-5 text-redfutura-red mr-2 mt-0.5 transform transition-transform group-hover:scale-110" />
                  <span className="text-sm text-gray-600">+54 9 11 4980-4006</span>
                </div>
                <div className="flex items-start group">
                  <Mail className="h-5 w-5 text-redfutura-red mr-2 mt-0.5 transform transition-transform group-hover:scale-110" />
                  <span className="text-sm text-gray-600">jorge@red-futura.com</span>
                </div>
                <div className="mt-4">
                  <button
                    onClick={handleContactClick}
                    className="text-redfutura-red hover:text-red-700 font-medium text-sm inline-flex items-center group"
                  >
                    Enviar mensaje
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 ml-1 transform transition-transform group-hover:translate-x-1"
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

          <div className="border-t border-gray-300 mt-10 pt-8">
            <p className="text-sm text-gray-500 text-center footer-animate">
              Copyright © {new Date().getFullYear()} Red Futura. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
