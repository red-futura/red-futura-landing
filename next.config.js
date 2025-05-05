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
  // Añadir configuración de optimización
  swcMinify: true,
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
    formats: ["image/webp"],
    minimumCacheTTL: 60,
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  // Optimizar la carga de fuentes
  optimizeFonts: true,
}

module.exports = nextConfig
