/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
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
      "v0.blob.com", // Añadido v0.blob.com como dominio permitido
    ],
    formats: ["image/webp", "image/avif"],
    minimumCacheTTL: 60 * 60 * 24 * 7,
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
    unoptimized: true, // Crucial para exportaciones estáticas
  },
  optimizeFonts: true,
  compress: true,
  swcMinify: true,
  onDemandEntries: {
    maxInactiveAge: 60 * 60 * 1000,
    pagesBufferLength: 5,
  },
  // Desactivar la optimización de CSS que requiere critters
  experimental: {
    optimizeCss: false,
    optimizePackageImports: ["lucide-react"],
  },
  // Configuración para exportación estática
  output: "export",
}

module.exports = nextConfig
