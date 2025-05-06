'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Menu, X, ChevronDown, ChevronUp } from 'lucide-react';
import { useContactModal } from '@/contexts/contact-modal-context';
import { productCategories } from '@/utils/product-categories';
import Link from 'next/link';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isProductsDropdownOpen, setIsProductsDropdownOpen] =
    useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownMobileRef = useRef<HTMLDivElement>(null);
  const { openModal } = useContactModal();

  // Detectar scroll para resaltar el botón de contacto
  useEffect(() => {
    const handleScroll = () => {
      // Consideramos que se ha hecho scroll después de 100px
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Cerrar el dropdown al hacer clic fuera de él
  useEffect(() => {
    const handleClickOutside = (event) => {
      const checkRefs = [
        dropdownMobileRef.current,
        dropdownRef.current,
      ];

      if (
        !checkRefs.some((ref) => ref && ref.contains(event.target))
      ) {
        setIsProductsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () =>
      document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleContactClick = (e) => {
    e.preventDefault();
    openModal();
    setIsMenuOpen(false);
  };

  // Función para manejar la navegación a páginas principales
  const navigateCallback = () => {
    setIsMenuOpen(false);
    setIsProductsDropdownOpen(false);
  };

  return (
    <header className='bg-white border-b sticky top-0 z-50 w-full h-20'>
      <div className='px-10 sm:px-20 lg:px-[88px] mx-auto max-w-[1400px] flex items-center justify-between h-full'>
        <Link
          href='/'
          className='flex-shrink-0 block select-none cursor-pointer'
          aria-label='Red Futura - Ir al inicio'
          onClick={navigateCallback}
        >
          <div className='relative h-12 w-48 md:h-14 md:w-56 pointer-events-none'>
            <Image
              src='/logo.png'
              alt='Red Futura Logo'
              fill
              className='object-contain'
              priority
            />
          </div>
        </Link>

        <nav className='hidden md:flex gap-8'>
          <Link
            href='/'
            className='text-redfutura-blue-dark hover:text-redfutura-red-bright font-medium text-base select-none'
            onClick={navigateCallback}
          >
            Home
          </Link>
          <Link
            href='/integrantes'
            className='text-redfutura-blue-dark hover:text-redfutura-red-bright font-medium text-base select-none'
            onClick={navigateCallback}
          >
            Integrantes
          </Link>
          <Link
            href='/proveedores'
            className='text-redfutura-blue-dark hover:text-redfutura-red-bright font-medium text-base select-none'
            onClick={navigateCallback}
          >
            Proveedores
          </Link>
          <div className='relative' ref={dropdownRef}>
            <button
              onClick={() =>
                setIsProductsDropdownOpen(!isProductsDropdownOpen)
              }
              className='text-redfutura-blue-dark hover:text-redfutura-red-bright font-medium text-base select-none flex items-center'
            >
              Productos
              {isProductsDropdownOpen ? (
                <ChevronUp className='ml-1 h-4 w-4' />
              ) : (
                <ChevronDown className='ml-1 h-4 w-4' />
              )}
            </button>
            {isProductsDropdownOpen && (
              <div className='absolute top-full left-0 mt-2 w-56 bg-white rounded-md shadow-lg py-1 z-50'>
                <Link
                  href='/productos'
                  className='block px-4 py-2 text-sm font-bold text-redfutura-blue hover:bg-gray-100'
                  onClick={navigateCallback}
                >
                  Ver todos
                </Link>
                <div className='border-t border-gray-200 my-1'></div>
                {productCategories.slice(1).map((category, index) => (
                  <Link
                    key={index}
                    href={`/productos#${category.slug}`}
                    className='block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100'
                    onClick={navigateCallback}
                  >
                    {category.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <button
            onClick={handleContactClick}
            className='text-redfutura-blue-dark hover:text-redfutura-red-bright font-medium text-base select-none'
          >
            Contacto
          </button>
        </nav>

        <button
          className='md:hidden p-1 rounded-full text-redfutura-blue-dark hover:text-redfutura-red-bright focus:outline-none'
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label='Menú'
        >
          {isMenuOpen ? (
            <X className='h-5 w-5' />
          ) : (
            <Menu className='h-5 w-5' />
          )}
        </button>
      </div>

      {/* Mobile menu - Simplificado */}
      {isMenuOpen && (
        <div className='md:hidden bg-white shadow-lg border-t border-gray-100'>
          <div className='px-10 sm:px-20 mx-auto'>
            <div className='flex flex-col gap-4 text-center py-4'>
              <Link
                href='/'
                className='block px-3 py-2 rounded-md text-base font-medium text-redfutura-blue-dark hover:text-redfutura-red-bright hover:bg-gray-50 select-none'
                onClick={navigateCallback}
              >
                Home
              </Link>
              <Link
                href='/integrantes'
                className='block px-3 py-2 rounded-md text-base font-medium text-redfutura-blue-dark hover:text-redfutura-red-bright hover:bg-gray-50 select-none'
                onClick={navigateCallback}
              >
                Integrantes
              </Link>
              <Link
                href='/proveedores'
                className='block px-3 py-2 rounded-md text-base font-medium text-redfutura-blue-dark hover:text-redfutura-red-bright hover:bg-gray-50 select-none'
                onClick={navigateCallback}
              >
                Proveedores
              </Link>
              <div className='relative' ref={dropdownMobileRef}>
                <button
                  onClick={() =>
                    setIsProductsDropdownOpen(!isProductsDropdownOpen)
                  }
                  className='w-full flex justify-center items-center px-3 py-2 rounded-md text-base font-medium text-redfutura-blue-dark hover:text-redfutura-red-bright hover:bg-gray-50 select-none'
                >
                  <span>Productos</span>
                  {isProductsDropdownOpen ? (
                    <ChevronUp className='ml-2 h-4 w-4' />
                  ) : (
                    <ChevronDown className='ml-2 h-4 w-4' />
                  )}
                </button>
                {isProductsDropdownOpen && (
                  <div className='mt-2 flex flex-col gap-1 text-center'>
                    <Link
                      href='/productos'
                      className='block px-3 py-1 text-sm font-bold text-redfutura-blue hover:text-redfutura-red-bright'
                      onClick={navigateCallback}
                    >
                      Ver todos
                    </Link>
                    <div className='border-t border-gray-200 my-1 mx-8'></div>
                    {productCategories
                      .slice(1)
                      .map((category, index) => (
                        <Link
                          key={index}
                          href={`/productos#${category.slug}`}
                          className='block px-3 py-1 text-sm text-gray-600 hover:text-redfutura-red-bright'
                          onClick={navigateCallback}
                        >
                          {category.name}
                        </Link>
                      ))}
                  </div>
                )}
              </div>
              <button
                onClick={handleContactClick}
                className='block px-3 py-2 rounded-md text-base font-medium text-redfutura-blue-dark hover:text-redfutura-red-bright hover:bg-gray-50 select-none'
              >
                Contacto
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
