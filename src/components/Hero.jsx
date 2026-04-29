const Hero = () => {
  return (
    <section className="pt-32 pb-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-5xl md:text-7xl font-black text-gen-black leading-tight mb-6">
          Impulsamos tu negocio con <br />
          <span className="text-gen-blue">Sistemas Inteligentes</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
          En Gen-A Systems desarrollamos soluciones de software a medida, 
          automatización con IA y plataformas escalables para empresas que buscan liderar el mercado digital.
        </p>
        <div className="flex justify-center gap-4">
          <button className="bg-gen-blue text-white px-8 py-4 rounded-xl font-bold hover:bg-black transition shadow-xl">
            Nuestros Servicios
          </button>
          <button className="border-2 border-gen-blue text-gen-blue px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition">
            Ver Proyectos
          </button>
        </div>
      </div>
    </section>
  )
}
export default Hero;