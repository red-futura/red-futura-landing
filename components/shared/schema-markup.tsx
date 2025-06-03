"use client"

import { usePathname } from "next/navigation"
import Script from "next/script"

export default function SchemaMarkup() {
  const pathname = usePathname()
  const isHomePage = pathname === "/" || pathname === "/home"

  // Schema para la organización
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Red Futura",
    url: "https://www.red-futura.com/",
    logo: "https://www.red-futura.com/logo.png",
    description:
      "Red Futura es un grupo de compras de comercio de electrónica, muebles y artículos para el hogar en Argentina.",
    address: {
      "@type": "PostalAddress",
      addressCountry: "Argentina",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+54-11-1234-5678",
      contactType: "customer service",
    },
    sameAs: ["https://www.facebook.com/redfutura", "https://www.instagram.com/redfutura"],
  }

  // Schema para la página de inicio
  const homePageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Red Futura | Grupo de Compras | Argentina",
    description:
      "Red Futura es un grupo de compras de comercio de electrónica, muebles y artículos para el hogar que une a más de 140 comercios en Argentina.",
    url: "https://www.red-futura.com/",
    mainEntity: {
      "@type": "Organization",
      name: "Red Futura",
      url: "https://www.red-futura.com/",
    },
  }

  // Schema para breadcrumbs
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Inicio",
        item: "https://www.red-futura.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name:
          pathname === "/productos"
            ? "Productos"
            : pathname === "/proveedores"
              ? "Proveedores"
              : pathname === "/integrantes"
                ? "Integrantes"
                : "",
        item: `https://www.red-futura.com${pathname}`,
      },
    ],
  }

  // Seleccionar el schema adecuado según la página
  const schemaData = isHomePage ? [organizationSchema, homePageSchema] : [organizationSchema, breadcrumbSchema]

  return (
    <Script
      id="schema-markup"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  )
}
