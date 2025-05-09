/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false, // Cambiado de true a false para mejorar rendimiento
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    domains: [
      "drive.google.com",
      "lh3.googleusercontent.com",
      "docs.google.com",
      "i.imgur.com",
      "imgur.com",
      "raw.githubusercontent.com",
      "githubusercontent.com",
      "firebasestorage.googleapis.com",
      "storage.googleapis.com",
    ],
    unoptimized: true,
  },
  // Optimizar la carga de imágenes
  images: {
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    domains: [
      "drive.google.com",
      "lh3.googleusercontent.com",
      "docs.google.com",
      "i.imgur.com",
      "imgur.com",
      "raw.githubusercontent.com",
      "githubusercontent.com",
      "firebasestorage.googleapis.com",
      "storage.googleapis.com",
    ],
    formats: ["image/webp", "image/avif"], // Añadir soporte para AVIF
    minimumCacheTTL: 60 * 60 * 24 * 7, // 7 días de caché
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    // Habilitar la optimización de imágenes
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  // Optimizar la carga de fuentes
  optimizeFonts: true,
  // Comprimir respuestas
  compress: true,
  // Optimizar para producción
  swcMinify: true,
  // Configuración de caché
  onDemandEntries: {
    // Mantener páginas en caché por más tiempo
    maxInactiveAge: 60 * 60 * 1000, // 1 hora
    pagesBufferLength: 5,
  },
  // Optimizar el tamaño del bundle
  experimental: {
    optimizeCss: true,
    optimizePackageImports: ["lucide-react"],
  },
}

module.exports = nextConfig
