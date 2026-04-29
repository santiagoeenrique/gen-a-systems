const Stats = () => {
  const data = [
    { label: "Proyectos Entregados", value: "+12" },
    { label: "Horas Ahorradas con IA", value: "450h" },
    { label: "Uptime de Sistemas", value: "99.9%" },
    { label: "Soporte Técnico", value: "24/7" },
  ]

  return (
    <section className="py-12 bg-gen-blue">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {data.map((item, i) => (
            <div key={i} className="text-white">
              <div className="text-3xl md:text-4xl font-black mb-1">{item.value}</div>
              <div className="text-xs uppercase tracking-widest font-bold opacity-80">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats;