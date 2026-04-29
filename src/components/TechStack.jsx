const TechStack = () => {
  const techs = [
    { name: "React", level: "Frontend" },
    { name: "Node.js", level: "Backend" },
    { name: "Tailwind v4", level: "Styling" },
    { name: "MongoDB", level: "Database" },
    { name: "Gemini AI", level: "Intelligence" },
    { name: "Vite", level: "Build Tool" }
  ]

  return (
    <section className="py-16 bg-white border-y border-gray-50">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-gen-blue font-bold tracking-widest uppercase text-sm mb-8">
          Tecnologías que dominamos
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          {techs.map((t, i) => (
            <div key={i} className="px-6 py-3 bg-gray-50 rounded-2xl border border-gray-100 shadow-sm hover:border-gen-blue transition-colors group">
              <span className="block text-lg font-bold text-gen-black">{t.name}</span>
              <span className="text-xs text-gray-400 group-hover:text-gen-blue">{t.level}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TechStack;