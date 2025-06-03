const ClientPage = () => {
  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Mini Hero Section */}
      <section className="bg-redfutura-gradient py-20 px-6 text-center">
        <h2 className="text-lg sm:text-2xl md:text-3xl font-bold text-white mb-4">
          Descubre Nuestros Productos Innovadores
        </h2>
        <p className="text-white text-md md:text-lg mb-8">Soluciones diseñadas para impulsar tu éxito.</p>
        <button className="bg-redfutura-red hover:bg-redfutura-red-dark text-white font-medium py-2 px-6 sm:py-3 sm:px-8 rounded-md shadow-sm hover:shadow-lg transition-all duration-300 text-sm sm:text-base">
          Ver Productos
        </button>
      </section>

      {/* Product Listing Section (Placeholder) */}
      <section className="py-12 px-6">
        <h3 className="text-2xl font-semibold mb-6">Nuestros Productos Destacados</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Placeholder Product Cards - Replace with actual product data */}
          <div className="bg-white rounded-lg shadow-md p-4">
            <h4 className="text-xl font-medium mb-2">Producto 1</h4>
            <p className="text-gray-700">Descripción breve del producto 1.</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-4">
            <h4 className="text-xl font-medium mb-2">Producto 2</h4>
            <p className="text-gray-700">Descripción breve del producto 2.</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-4">
            <h4 className="text-xl font-medium mb-2">Producto 3</h4>
            <p className="text-gray-700">Descripción breve del producto 3.</p>
          </div>
        </div>
      </section>

      {/* Call to Action Section (Placeholder) */}
      <section className="bg-gray-200 py-12 px-6 text-center">
        <h3 className="text-2xl font-semibold mb-4">¿Listo para empezar?</h3>
        <p className="text-gray-700 mb-6">
          Contáctanos hoy mismo para descubrir cómo nuestros productos pueden beneficiarte.
        </p>
        <button className="bg-blue-500 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-md shadow-sm hover:shadow-lg transition-all duration-300">
          Contáctanos
        </button>
      </section>
    </div>
  )
}

export default ClientPage
