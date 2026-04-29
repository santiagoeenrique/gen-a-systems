const Process = () => {
  const steps = [
    {
      num: "01",
      title: "Consultoría Técnica",
      desc: "Analizamos los cuellos de botella de tu negocio para identificar dónde la automatización puede ahorrarte más tiempo."
    },
    {
      num: "02",
      title: "Desarrollo a Medida",
      desc: "Construimos tu plataforma utilizando el stack MERN, asegurando que sea rápida, segura y escalable."
    },
    {
      num: "03",
      title: "Integración de IA",
      desc: "Implementamos modelos inteligentes que aprenden de tus datos para tomar decisiones autónomas."
    }
  ]

  return (
    <section className="py-24 bg-gen-black text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-4xl font-black mb-4">Nuestro <span className="text-gen-blue">Método</span></h2>
          <p className="text-gray-400 max-w-xl">De la idea al despliegue: cómo transformamos procesos manuales en activos digitales de alto rendimiento.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-12">
          {steps.map((s, i) => (
            <div key={i} className="relative group">
              <div className="text-6xl font-black text-white/5 absolute -top-10 -left-4 group-hover:text-gen-blue/20 transition-colors">
                {s.num}
              </div>
              <h3 className="text-2xl font-bold mb-4 relative z-10">{s.title}</h3>
              <p className="text-gray-400 leading-relaxed relative z-10">
                {s.desc}
              </p>
              <div className="w-12 h-1 bg-gen-blue mt-6 group-hover:w-full transition-all duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Process;