export default function SchemaMarkup() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Red Futura",
    url: "https://www.red-futura.com",
    logo: "https://www.red-futura.com/logo.png",
    description:
      "Red Futura es una red de compras colaborativa para pequeñas y medianas empresas dedicadas a la venta de artículos para el hogar, muebles y tecnología en Argentina.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "La Pampa 2326",
      addressLocality: "Buenos Aires",
      addressRegion: "CABA",
      postalCode: "1428",
      addressCountry: "AR",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+54 9 11 4980-4006",
      contactType: "customer service",
      email: "jorge@red-futura.com",
    },
    sameAs: ["https://www.linkedin.com/company/red-futura", "https://www.instagram.com/redfutura"],
  }

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Red Futura",
    image: "https://www.red-futura.com/logo.png",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "La Pampa 2326",
      addressLocality: "Buenos Aires",
      addressRegion: "CABA",
      postalCode: "1428",
      addressCountry: "AR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "-34.5638",
      longitude: "-58.4655",
    },
    telephone: "+54 9 11 4980-4006",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
    </>
  )
}
