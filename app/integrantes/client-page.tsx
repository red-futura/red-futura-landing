const ClientPage = () => {
  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Mini Hero Section */}
      <section className="bg-redfutura-gradient py-20 px-6 text-center">
        <h2 className="text-lg sm:text-2xl md:text-3xl font-bold text-white mb-4">Únete a Nuestro Equipo de Futuro</h2>
        <p className="text-white text-md md:text-lg mb-8">
          Estamos buscando personas apasionadas y talentosas para construir el futuro con nosotros.
        </p>
        <a
          href="/contacto"
          className="bg-redfutura-red hover:bg-redfutura-red-dark text-white font-medium py-2 px-6 sm:py-3 sm:px-8 rounded-md shadow-sm hover:shadow-lg transition-all duration-300 text-sm sm:text-base"
        >
          Aplica Ahora
        </a>
      </section>

      {/* Integrantes Section (Placeholder) */}
      <section className="py-12 px-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
          Conoce a Nuestro Equipo (Próximamente)
        </h2>
        <p className="text-gray-600 text-center">
          Estamos trabajando para presentarte a los miembros de nuestro equipo. ¡Mantente atento!
        </p>
      </section>

      {/* Benefits Section (Placeholder) */}
      <section className="py-12 px-6 bg-white">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
          Beneficios de Unirte a Nosotros (Próximamente)
        </h2>
        <p className="text-gray-600 text-center">
          Descubre los increíbles beneficios que ofrecemos a nuestros integrantes. ¡Más información pronto!
        </p>
      </section>
    </div>
  )
}

export default ClientPage
