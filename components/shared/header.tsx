"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { Menu, X, ChevronDown, ChevronUp } from "lucide-react"
import { useContactModal } from "@/contexts/contact-modal-context"
import { trackHeaderNavigation, trackCTAContactForm } from "@/services/events"
import { productCategories } from "@/utils/product-categories"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [isProductsDropdownOpen, setIsProductsDropdownOpen] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const dropdownRef = useRef(null)
  const mobileDropdownRef = useRef(null)
  const { openModal } = useContactModal()
  const router = useRouter()
  const pathname = usePathname()
  const isHomePage = pathname === "/" || pathname === "/home"

  // Detectar scroll para resaltar el botón de contacto
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Efecto para animaciones de entrada - solo en la home
  useEffect(() => {
    setIsLoaded(true)
  }, [isHomePage])

  // Cerrar el dropdown al hacer clic fuera de él
  useEffect(() => {
    const handleClickOutside = (event) => {
      const clickedOutsideDesktop = dropdownRef.current && !dropdownRef.current.contains(event.target)
      const clickedOutsideMobile = mobileDropdownRef.current && !mobileDropdownRef.current.contains(event.target)

      if (clickedOutsideDesktop && (clickedOutsideMobile || !mobileDropdownRef.current)) {
        setIsProductsDropdownOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const getCurrentPage = (): string => {
    if (pathname === "/" || pathname === "/home") return "home"
    if (pathname === "/integrantes") return "integrantes"
    if (pathname === "/productos") return "productos"
    if (pathname === "/proveedores") return "proveedores"
    return pathname.replace("/", "") || "unknown"
  }

  const handleContactClick = (e) => {
    e.preventDefault()
    const currentPage = getCurrentPage()
    trackCTAContactForm(currentPage, "header_contact_button")
    openModal()
    setIsMenuOpen(false)
  }

  const handleNavClick = (destination: string, e?: React.MouseEvent) => {
    if (e) e.preventDefault()

    // Trackear navegación
    trackHeaderNavigation(destination)

    // Cerrar menús
    setIsMenuOpen(false)
    setIsProductsDropdownOpen(false)

    // Navegar
    if (destination === "productos") {
      router.push("/productos")
    } else if (destination.startsWith("productos_")) {
      const category = destination.replace("productos_", "")
      router.push(`/productos#${category}`)
    } else {
      router.push(`/${destination === "home" ? "" : destination}`)
    }
  }

  const handleLogoClick = (e) => {
    e.preventDefault()
    trackHeaderNavigation("logo")
    router.push("/")
  }

  return (
    <header
      className={`bg-white border-b sticky top-0 z-50 w-full h-[60px] md:h-header transition-all duration-300 ${scrolled ? "shadow-md" : ""}`}
    >
      <div className="content-container flex items-center justify-between h-full">
        <Link
          href="/"
          onClick={handleLogoClick}
          className={`flex-shrink-0 block select-none cursor-pointer ${
            isHomePage ? `transition-opacity duration-500 ${isLoaded ? "opacity-100" : "opacity-0"}` : "opacity-100"
          }`}
          aria-label="Red Futura - Ir al inicio"
        >
          <div className="relative h-10 w-40 md:h-14 md:w-56 pointer-events-none">
            <Image src="/logo.png" alt="Red Futura Logo" fill className="object-contain" priority />
          </div>
        </Link>

        <nav
          className={`hidden md:flex gap-8 ${
            isHomePage
              ? `transition-all duration-500 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`
              : "opacity-100"
          }`}
        >
          <button onClick={(e) => handleNavClick("home", e)} className="nav-link">
            Home
          </button>
          <button onClick={(e) => handleNavClick("integrantes", e)} className="nav-link">
            Integrantes
          </button>
          <button onClick={(e) => handleNavClick("proveedores", e)} className="nav-link">
            Proveedores
          </button>
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => {
                setIsProductsDropdownOpen(!isProductsDropdownOpen)
                if (!isProductsDropdownOpen) {
                  trackHeaderNavigation("productos_dropdown_open")
                }
              }}
              className="nav-link flex items-center"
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
                <button
                  onClick={() => handleNavClick("productos")}
                  className="block w-full text-left px-4 py-2 text-sm font-bold text-redfutura-blue hover:bg-gray-100 transition-colors"
                >
                  Ver todos
                </button>
                <div className="border-t border-gray-200 my-1"></div>
                {productCategories.slice(1).map((category, index) => (
                  <button
                    key={index}
                    onClick={() => handleNavClick(`productos_${category.slug}`)}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button
            onClick={handleContactClick}
            className={`nav-link ${scrolled ? "text-redfutura-red font-semibold" : ""} transition-colors duration-150`}
          >
            Contacto
          </button>
        </nav>

        <button
          className={`md:hidden p-1 rounded-full text-redfutura-blue-dark hover:text-redfutura-red-bright focus:outline-none ${
            isHomePage ? `transition-all duration-500 ${isLoaded ? "opacity-100" : "opacity-0"}` : "opacity-100"
          }`}
          onClick={() => {
            setIsMenuOpen(!isMenuOpen)
            if (!isMenuOpen) {
              trackHeaderNavigation("mobile_menu_open")
            }
          }}
          aria-label="Menú"
        >
          {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white shadow-lg border-t border-gray-100">
          <div className="px-10 sm:px-20 mx-auto">
            <div className="flex flex-col gap-4 text-center py-4">
              <button
                onClick={() => handleNavClick("home")}
                className="block px-3 py-2 rounded-md text-base font-medium text-redfutura-blue-dark hover:text-redfutura-red-bright hover:bg-gray-50 select-none transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => handleNavClick("integrantes")}
                className="block px-3 py-2 rounded-md text-base font-medium text-redfutura-blue-dark hover:text-redfutura-red-bright hover:bg-gray-50 select-none transition-colors"
              >
                Integrantes
              </button>
              <button
                onClick={() => handleNavClick("proveedores")}
                className="block px-3 py-2 rounded-md text-base font-medium text-redfutura-blue-dark hover:text-redfutura-red-bright hover:bg-gray-50 select-none transition-colors"
              >
                Proveedores
              </button>
              <div className="relative" ref={mobileDropdownRef}>
                <button
                  onClick={() => {
                    setIsProductsDropdownOpen(!isProductsDropdownOpen)
                    if (!isProductsDropdownOpen) {
                      trackHeaderNavigation("productos_dropdown_mobile_open")
                    }
                  }}
                  className="w-full flex justify-center items-center px-3 py-2 rounded-md text-base font-medium text-redfutura-blue-dark hover:text-redfutura-red-bright hover:bg-gray-50 select-none transition-colors"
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
                    <button
                      onClick={() => handleNavClick("productos")}
                      className="block px-3 py-1 text-sm font-bold text-redfutura-blue hover:text-redfutura-red-bright transition-colors"
                    >
                      Ver todos
                    </button>
                    <div className="border-t border-gray-200 my-1 mx-8"></div>
                    {productCategories.slice(1).map((category, index) => (
                      <button
                        key={index}
                        onClick={() => handleNavClick(`productos_${category.slug}`)}
                        className="block px-3 py-1 text-sm text-gray-600 hover:text-redfutura-red-bright transition-colors"
                      >
                        {category.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <button
                onClick={handleContactClick}
                className="block px-3 py-2 rounded-md text-base font-medium text-redfutura-blue-dark hover:text-redfutura-red-bright hover:bg-gray-50 select-none transition-colors"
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
