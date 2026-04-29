const FAQ = () => {
  const faqs = [
    { q: "¿Cuánto tarda un desarrollo?", a: "Depende la complejidad, pero un MVP funcional suele estar listo en 3 a 5 semanas." },
    { q: "¿Es segura la IA para mis datos?", a: "Totalmente. Implementamos capas de seguridad y encriptación en cada integración de modelos de lenguaje." },
    { q: "¿Ofrecen mantenimiento?", a: "Sí, todos nuestros sistemas incluyen soporte post-lanzamiento para asegurar que todo corra al 100%." }
  ]

  return (
    <section className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-3xl font-black mb-12 text-center">Preguntas <span className="text-gen-blue">Frecuentes</span></h2>
        <div className="space-y-6">
          {faqs.map((f, i) => (
            <div key={i} className="p-6 rounded-2xl border border-gray-100 hover:border-gen-blue transition-colors">
              <h3 className="font-bold text-lg mb-2">{f.q}</h3>
              <p className="text-gray-600">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ;