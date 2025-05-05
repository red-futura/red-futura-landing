"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { Menu, X, ChevronDown, ChevronUp } from "lucide-react"
import { useContactModal } from "@/contexts/contact-modal-context"
import { productCategories } from "@/utils/product-categories"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [isProductsDropdownOpen, setIsProductsDropdownOpen] = useState(false)
  const dropdownRef = useRef(null)
  const { openModal } = useContactModal()

  // Detectar scroll para resaltar el botón de contacto
  useEffect(() => {
    const handleScroll = () => {
      // Consideramos que se ha hecho scroll después de 100px
      setScrolled(window.scrollY > 100)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Cerrar el dropdown al hacer clic fuera de él
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsProductsDropdownOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleContactClick = (e) => {
    e.preventDefault()
    openModal()
    setIsMenuOpen(false)
  }

  // Función simplificada para manejar la navegación a productos
  const navigateToProducts = (e, path) => {
    e.preventDefault()

    // Cerrar menús
    setIsMenuOpen(false)
    setIsProductsDropdownOpen(false)

    // Navegación directa sin efectos adicionales
    if (path === "productos") {
      window.location.href = "/productos"
    } else {
      window.location.href = `/productos#${path}`
    }
  }

  // Función para manejar la navegación a páginas principales
  const navigateToPage = (e, path) => {
    e.preventDefault()
    window.location.href = path
    setIsMenuOpen(false)
  }

  return (
    <header className="bg-white border-b sticky top-0 z-50 w-full h-20">
      <div className="px-10 sm:px-20 lg:px-[88px] mx-auto max-w-[1400px] flex items-center justify-between h-full">
        <a
          href="/"
          className="flex-shrink-0 block select-none cursor-pointer"
          aria-label="Red Futura - Ir al inicio"
          onClick={(e) => navigateToPage(e, "/")}
        >
          <div className="relative h-12 w-48 md:h-14 md:w-56 pointer-events-none">
            <Image src="/logo.png" alt="Red Futura Logo" fill className="object-contain" priority />
          </div>
        </a>

        <nav className="hidden md:flex gap-8">
          <a
            href="/"
            className="text-redfutura-blue-dark hover:text-redfutura-red-bright font-medium text-base select-none"
            onClick={(e) => navigateToPage(e, "/")}
          >
            Home
          </a>
          <a
            href="/integrantes"
            className="text-redfutura-blue-dark hover:text-redfutura-red-bright font-medium text-base select-none"
            onClick={(e) => navigateToPage(e, "/integrantes")}
          >
            Integrantes
          </a>
          <a
            href="/proveedores"
            className="text-redfutura-blue-dark hover:text-redfutura-red-bright font-medium text-base select-none"
            onClick={(e) => navigateToPage(e, "/proveedores")}
          >
            Proveedores
          </a>
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsProductsDropdownOpen(!isProductsDropdownOpen)}
              className="text-redfutura-blue-dark hover:text-redfutura-red-bright font-medium text-base select-none flex items-center"
            >
              Productos
              {isProductsDropdownOpen ? (
                <ChevronUp className="ml-1 h-4 w-4" />
              ) : (
                <ChevronDown className="ml-1 h-4 w-4" />
              )}
            </button>
            {isProductsDropdownOpen && (
              <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-md shadow-lg py-1 z-50">
                <a
                  href="/productos"
                  className="block px-4 py-2 text-sm font-bold text-redfutura-blue hover:bg-gray-100"
                  onClick={(e) => navigateToProducts(e, "productos")}
                >
                  Ver todos
                </a>
                <div className="border-t border-gray-200 my-1"></div>
                {productCategories.slice(1).map((category, index) => (
                  <a
                    key={index}
                    href={`/productos#${category.slug}`}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    onClick={(e) => navigateToProducts(e, category.slug)}
                  >
                    {category.name}
                  </a>
                ))}
              </div>
            )}
          </div>
          <button
            onClick={handleContactClick}
            className="text-redfutura-blue-dark hover:text-redfutura-red-bright font-medium text-base select-none"
          >
            Contacto
          </button>
        </nav>

        <button
          className="md:hidden p-1 rounded-full text-redfutura-blue-dark hover:text-redfutura-red-bright focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Menú"
        >
          {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu - Simplificado */}
      {isMenuOpen && (
        <div className="md:hidden bg-white shadow-lg border-t border-gray-100">
          <div className="px-10 sm:px-20 mx-auto">
            <div className="flex flex-col gap-4 text-center py-4">
              <a
                href="/"
                className="block px-3 py-2 rounded-md text-base font-medium text-redfutura-blue-dark hover:text-redfutura-red-bright hover:bg-gray-50 select-none"
                onClick={(e) => navigateToPage(e, "/")}
              >
                Home
              </a>
              <a
                href="/integrantes"
                className="block px-3 py-2 rounded-md text-base font-medium text-redfutura-blue-dark hover:text-redfutura-red-bright hover:bg-gray-50 select-none"
                onClick={(e) => navigateToPage(e, "/integrantes")}
              >
                Integrantes
              </a>
              <a
                href="/proveedores"
                className="block px-3 py-2 rounded-md text-base font-medium text-redfutura-blue-dark hover:text-redfutura-red-bright hover:bg-gray-50 select-none"
                onClick={(e) => navigateToPage(e, "/proveedores")}
              >
                Proveedores
              </a>
              <div className="relative">
                <button
                  onClick={() => setIsProductsDropdownOpen(!isProductsDropdownOpen)}
                  className="w-full flex justify-center items-center px-3 py-2 rounded-md text-base font-medium text-redfutura-blue-dark hover:text-redfutura-red-bright hover:bg-gray-50 select-none"
                >
                  <span>Productos</span>
                  {isProductsDropdownOpen ? (
                    <ChevronUp className="ml-2 h-4 w-4" />
                  ) : (
                    <ChevronDown className="ml-2 h-4 w-4" />
                  )}
                </button>
                {isProductsDropdownOpen && (
                  <div className="mt-2 flex flex-col gap-1 text-center">
                    <a
                      href="/productos"
                      className="block px-3 py-1 text-sm font-bold text-redfutura-blue hover:text-redfutura-red-bright"
                      onClick={(e) => {
                        e.preventDefault()
                        setIsMenuOpen(false)
                        setIsProductsDropdownOpen(false)
                        window.location.href = "/productos"
                      }}
                    >
                      Ver todos
                    </a>
                    <div className="border-t border-gray-200 my-1 mx-8"></div>
                    {productCategories.slice(1).map((category, index) => (
                      <a
                        key={index}
                        href={`/productos#${category.slug}`}
                        className="block px-3 py-1 text-sm text-gray-600 hover:text-redfutura-red-bright"
                        onClick={(e) => {
                          e.preventDefault()
                          setIsMenuOpen(false)
                          setIsProductsDropdownOpen(false)
                          window.location.href = `/productos#${category.slug}`
                        }}
                      >
                        {category.name}
                      </a>
                    ))}
                  </div>
                )}
              </div>
              <button
                onClick={handleContactClick}
                className="block px-3 py-2 rounded-md text-base font-medium text-redfutura-blue-dark hover:text-redfutura-red-bright hover:bg-gray-50 select-none"
              >
                Contacto
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
