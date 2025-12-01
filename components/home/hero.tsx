"use client"

import { useState, useEffect, useRef } from "react"
import { useContactModal } from "@/contexts/contact-modal-context"
import { trackCTAContactForm } from "@/services/events"
import Image from "next/image"
import VideoModal from "@/components/home/video-modal"
import { useComerciosCount } from "@/hooks/use-comercios-count"

export default function Hero() {
  const { openModal } = useContactModal()
  const { count } = useComerciosCount()
  const [showContent, setShowContent] = useState(false)
  const ctaRef = useRef<HTMLAnchorElement>(null)
  const [isSmallScreen, setIsSmallScreen] = useState<boolean>(false)
  const [isVerySmallScreen, setIsVerySmallScreen] = useState<boolean>(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const [showTitle, setShowTitle] = useState(false)
  const [showSubtitle, setShowSubtitle] = useState(false)
  const [showCTA, setShowCTA] = useState(false)
  const [showVideo, setShowVideo] = useState(false)

  const handleContactClick = (e) => {
    e.preventDefault()
    trackCTAContactForm("home", "hero")
    openModal()
  }

  useEffect(() => {
    const handleResize = () => {
      const smallScreen = window.innerWidth < 640
      const verySmallScreen = window.innerWidth < 360
      setIsSmallScreen(smallScreen)
      setIsVerySmallScreen(verySmallScreen)
    }

    handleResize()

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  useEffect(() => {
    setIsLoaded(true)

    const titleTimer = setTimeout(() => {
      setShowTitle(true)
    }, 150)

    const subtitleTimer = setTimeout(() => {
      setShowSubtitle(true)
    }, 400)

    const ctaTimer = setTimeout(() => {
      setShowCTA(true)
    }, 650)

    const videoTimer = setTimeout(() => {
      setShowVideo(true)
    }, 900)

    return () => {
      clearTimeout(titleTimer)
      clearTimeout(subtitleTimer)
      clearTimeout(ctaTimer)
      clearTimeout(videoTimer)
    }
  }, [])

  const titleText = "Somos una Red de Compras de electrónica, muebles y artículos para el hogar"
  const subtitleText = `Más de ${count} comercios ya son parte, facilitando su acceso a proveedores, tanto nacionales como internacionales`
  const line1 = "Agenda una llamada con nosotros"
  const line2 = "sin compromiso y te contamos todo"

  return (
    <section
      id="top"
      className="relative bg-redfutura-blue h-[80vh] sm:h-[90vh] min-h-[550px] sm:min-h-[600px] max-h-[800px] sm:max-h-[900px] overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <Image
          src="/electronics-store-blurred.jpeg"
          alt="Tienda de electrónica"
          fill
          priority={true}
          quality={80}
          sizes="100vw"
          className={`object-cover transition-opacity duration-1000 ease-in-out ${isLoaded ? "opacity-100" : "opacity-0"}`}
          placeholder="blur"
          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAoHBwkHBgoJCAkLCwoMDxkQDw4ODx4WFxIZJCAmJSMgIyIoLTkwKCo2KyIjMkQyNjs9QEBAJjBGS0U+Sjk/QD3/2wBDAQsLCw8NDx0QEB09KSMpPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT3/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAb/xAAhEAACAQIGAwAAAAAAAAAAAAABAgMABAUGERIhMUFRcf/EABQBAQAAAAAAAAAAAAAAAAAAAAD/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCZTWxuJbK3ubSSG4hkGUkTtWU9QQeRQUADP//Z"
          unoptimized={true}
        />
      </div>

      <div
        className={`absolute inset-0 bg-redfutura-blue bg-opacity-75 z-10 transition-opacity duration-1000 ease-in-out ${isLoaded ? "opacity-100" : "opacity-0"}`}
      ></div>

      <div className="content-container relative z-20 h-full flex flex-col justify-center">
        <div className={`${isSmallScreen ? "hidden" : "flex flex-col md:flex-row items-start justify-between"}`}>
          <div className="max-w-2xl">
            <h1
              className={`hero-title mb-6 text-3xl md:text-4xl lg:text-5xl leading-tight transition-all duration-400 ease-out transform ${
                showTitle ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ willChange: "transform, opacity" }}
            >
              {titleText}
            </h1>

            <p
              className={`hero-subtitle text-base md:text-lg lg:text-xl leading-snug mb-8 transition-all duration-400 ease-out transform ${
                showSubtitle ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ willChange: "transform, opacity" }}
            >
              {subtitleText}
            </p>

            <div
              className={`mt-4 md:mt-8 flex flex-col items-start transition-all duration-400 ease-out transform ${
                showCTA ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ willChange: "transform, opacity" }}
            >
              <div className="flex flex-col items-center w-auto">
                <a
                  ref={ctaRef}
                  href="#"
                  onClick={handleContactClick}
                  className="w-full bg-redfutura-red hover:bg-redfutura-red-dark text-white font-medium !rounded-md shadow-sm hover:shadow-lg transition-all duration-300 text-center py-3 px-8 text-lg"
                >
                  Te explicamos cómo
                </a>

                <div className="w-full mt-3">
                  <p className="text-white opacity-80 text-sm leading-tight text-center">
                    {line1}
                    <br />
                    {line2}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div
            className={`flex flex-col items-end mt-8 md:mt-0 md:ml-8 md:w-auto md:self-start transform transition-all duration-500 ease-out ${
              showVideo ? "opacity-100 translate-x-0" : "opacity-0 translate-x-6"
            }`}
            style={{ willChange: "transform, opacity" }}
          >
            <VideoModal videoId="1WzBOKs5HPI" />
          </div>
        </div>

        <div
          className={`${isSmallScreen ? "flex flex-col items-center justify-center text-center h-full px-4 py-6" : "hidden"}`}
        >
          <div className="flex flex-col items-center mb-6">
            <h1
              className={`hero-title text-center leading-tight tracking-tight mb-4 transition-all duration-400 ease-out transform ${
                showTitle ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{
                willChange: "transform, opacity",
                fontSize: "1.5rem",
                lineHeight: "1.15",
              }}
            >
              {titleText}
            </h1>

            <p
              className={`hero-subtitle text-center text-sm leading-snug font-medium transition-all duration-400 ease-out transform ${
                showSubtitle ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ willChange: "transform, opacity" }}
            >
              {subtitleText}
            </p>
          </div>

          <div
            className={`w-full max-w-xs mx-auto mb-4 transition-all duration-400 ease-out transform ${
              showCTA ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
            style={{ willChange: "transform, opacity" }}
          >
            <a
              ref={ctaRef}
              href="#"
              onClick={handleContactClick}
              className="w-full block bg-redfutura-red hover:bg-redfutura-red-dark text-white font-bold !rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 text-center py-4 px-6 text-lg"
            >
              Te explicamos cómo
            </a>
          </div>

          <div
            className={`w-full max-w-xs mx-auto mb-4 transition-all duration-400 ease-out transform ${
              showCTA ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
            style={{ willChange: "transform, opacity" }}
          >
            <p className="text-white opacity-90 text-xs leading-relaxed text-center font-medium">
              {line1}
              <br />
              {line2}
            </p>
          </div>

          <div
            className={`w-full max-w-xs mx-auto transition-all duration-400 ease-out transform ${
              showVideo ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
            style={{ willChange: "transform, opacity" }}
          >
            <VideoModal videoId="1WzBOKs5HPI" />
          </div>
        </div>
      </div>
    </section>
  )
}
