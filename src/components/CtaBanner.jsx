const CtaBanner = () => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto bg-gen-blue rounded-[3rem] p-12 md:p-24 text-center text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            {/* Un patrón de fondo simple */}
            <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        </div>
        
        <h2 className="text-4xl md:text-6xl font-black mb-8 relative z-10">
          ¿Tu negocio está listo <br /> para la era de la <span className="underline decoration-gen-black">IA</span>?
        </h2>
        <p className="text-xl mb-12 opacity-90 max-w-2xl mx-auto relative z-10">
          No dejes que la competencia te gane. Implementá soluciones que escalan solas.
        </p>
        <a href="#contacto" className="inline-block bg-white text-gen-blue px-10 py-5 rounded-2xl font-black text-lg hover:bg-gen-black hover:text-white transition-all relative z-10">
          Solicitar Diagnóstico Gratis
        </a>
      </div>
    </section>
  )
}

export default CtaBanner;