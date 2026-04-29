const Services = () => {
  const services = [
    {
      title: "Sistemas de Gestión IA",
      desc: "Automatizamos turnos y atención al cliente con agentes inteligentes integrados.",
      icon: "🤖"
    },
    {
      title: "Desarrollo Cloud",
      desc: "Plataformas escalables con arquitectura moderna para alto tráfico de usuarios.",
      icon: "☁️"
    },
    {
      title: "Automatización Web",
      desc: "Convertimos procesos manuales en flujos digitales eficientes y rápidos.",
      icon: "⚡"
    }
  ]

  return (
    <section id="servicios" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-16">Nuestras Soluciones</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl border border-gray-100 hover:shadow-2xl transition-all group">
              <div className="text-4xl mb-6">{s.icon}</div>
              <h3 className="text-xl font-bold mb-4 group-hover:text-gen-blue transition">{s.title}</h3>
              <p className="text-gray-600 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services