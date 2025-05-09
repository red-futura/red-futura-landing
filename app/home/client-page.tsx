"use client"

import { lazy, Suspense, useEffect } from "react"
import Hero from "@/components/home/hero"
import { useAnimation } from "@/contexts/animation-context"

// Importar componentes con lazy loading
const Features = lazy(() => import("@/components/home/features"))
const HowItWorks = lazy(() => import("@/components/home/how-it-works"))
const Testimonials = lazy(() => import("@/components/home/testimonials"))
const About = lazy(() => import("@/components/home/about"))
const FAQ = lazy(() => import("@/components/home/faq"))

// Componente de esqueleto para secciones en carga
const SectionSkeleton = () => (
  <div className="animate-pulse">
    <div className="h-8 bg-gray-200 rounded w-1/3 mx-auto mb-4"></div>
    <div className="h-4 bg-gray-200 rounded w-2/3 mx-auto mb-8"></div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {[1, 2, 3].map((i) => (
        <div key={i} className="bg-white rounded-lg p-6 shadow-sm">
          <div className="h-12 w-12 bg-gray-200 rounded-full mx-auto mb-4"></div>
          <div className="h-6 bg-gray-200 rounded w-3/4 mx-auto mb-3"></div>
          <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-5/6 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-4/6 mb-4"></div>
        </div>
      ))}
    </div>
  </div>
)

export default function ClientPage() {
  const { setHasSeenAnimations } = useAnimation()

  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0)

    // Inicializar animaciones globales
    const cleanupAnimations = () => {
      // Limpiar event listeners cuando el componente se desmonte
      window.removeEventListener("scroll", () => {})
    }

    return cleanupAnimations
  }, [])

  return (
    <main>
      {/* Hero siempre carga inmediatamente ya que es crítico */}
      <Hero />

      <div className="home-gradient-container">
        <div className="home-section">
          <Suspense fallback={<SectionSkeleton />}>
            <Features />
          </Suspense>
        </div>

        <div className="home-section">
          <Suspense fallback={<SectionSkeleton />}>
            <HowItWorks />
          </Suspense>
        </div>

        <div className="home-section">
          <Suspense fallback={<SectionSkeleton />}>
            <Testimonials />
          </Suspense>
        </div>

        <div className="home-section">
          <Suspense fallback={<SectionSkeleton />}>
            <About />
          </Suspense>
        </div>

        <div className="home-section">
          <Suspense fallback={<SectionSkeleton />}>
            <FAQ />
          </Suspense>
        </div>
      </div>
    </main>
  )
}
