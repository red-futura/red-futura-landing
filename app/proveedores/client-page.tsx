const ClientPage = () => {
  return (
    <div>
      {/* Mini Hero Section */}
      <section className="bg-gray-100 py-12">
        <div className="container mx-auto text-center">
          <h1 className="text-lg sm:text-2xl md:text-3xl font-bold text-white mb-4">
            Encuentra a los mejores proveedores para tu negocio
          </h1>
          <p className="text-gray-300 text-base sm:text-lg mb-8">
            Conecta con proveedores confiables y optimiza tu cadena de suministro.
          </p>
          <a
            href="#"
            className="bg-redfutura-red hover:bg-redfutura-red-dark text-white font-medium py-2 px-6 sm:py-3 sm:px-8 rounded-md shadow-sm hover:shadow-lg transition-all duration-300 text-sm sm:text-base"
          >
            Explorar Proveedores
          </a>
        </div>
      </section>

      {/* Featured Suppliers Section (Example) */}
      <section className="py-16">
        <div className="container mx-auto">
          <h2 className="text-2xl font-semibold text-gray-800 mb-8">Proveedores Destacados</h2>
          {/* Add supplier cards or listings here */}
          <p>Contenido de proveedores destacados.</p>
        </div>
      </section>

      {/* Call to Action Section (Example) */}
      <section className="bg-gray-200 py-16">
        <div className="container mx-auto text-center">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">¿Eres un proveedor?</h2>
          <p className="text-gray-600 text-lg mb-8">
            Únete a nuestra plataforma y conecta con miles de clientes potenciales.
          </p>
          <a
            href="#"
            className="bg-blue-500 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-md shadow-sm hover:shadow-lg transition-all duration-300"
          >
            Regístrate como Proveedor
          </a>
        </div>
      </section>
    </div>
  )
}

export default ClientPage
