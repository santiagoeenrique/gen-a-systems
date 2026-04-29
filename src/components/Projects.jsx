import React from 'react';
import FocusPreview from './FocusPreview'; // Importamos el componente de arriba

const Projects = () => {
  const projects = [
    {
      title: "Focus - Salud & Gestión",
      tech: "React • Supabase • Tailwind",
      desc: "Plataforma integral para prestadores de salud que centraliza la gestión de turnos y pacientes con una interfaz profesional.",
      link: "https://focus-gestores.vercel.app", // Tu URL real de Vercel
      preview: <FocusPreview />
    },
    {
      title: "Real-Time Crypto Tracker",
      tech: "Socket.io • API Integration",
      desc: "Panel de control para seguimiento de activos digitales con actualizaciones en tiempo real y análisis de tendencias del mercado.",
      link: "#",
      preview: (
        <div className="w-full h-full bg-slate-900 flex flex-col p-4 justify-center items-center overflow-hidden">
             {/* Simulación de gráfico de crypto */}
             <div className="flex items-end gap-1 h-32">
                {[40, 70, 45, 90, 65, 80, 50].map((h, i) => (
                    <div key={i} className="w-4 bg-gen-blue rounded-t-sm animate-bounce" style={{ height: `${h}%`, animationDuration: `${i + 1}s` }}></div>
                ))}
             </div>
             <div className="mt-4 text-green-400 font-mono text-xl">BTC +4.25%</div>
        </div>
      )
    }
  ];

  return (
    <section id="proyectos" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-black mb-12">Proyectos <span className="text-gen-blue">Recientes</span></h2>
        
        <div className="grid md:grid-cols-2 gap-12">
          {projects.map((p, i) => (
            <a key={i} href={p.link} target="_blank" rel="noopener noreferrer" className="group cursor-pointer block">
              
              {/* Contenedor de la Previsualización */}
              <div className="h-80 md:h-[400px] bg-slate-100 rounded-3xl mb-6 overflow-hidden border border-gray-200 group-hover:border-gen-blue transition-all relative">
                
                {/* El Componente Live */}
                <div className="absolute inset-0 group-hover:scale-105 transition-transform duration-700 ease-out">
                  {p.preview}
                </div>

                {/* Overlay que aparece al hacer Hover */}
                <div className="absolute inset-0 bg-gen-blue/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                  <span className="bg-white text-gen-blue px-6 py-3 rounded-2xl font-black shadow-xl translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    VISITAR APP ↗
                  </span>
                </div>
              </div>

              {/* Textos Informativos */}
              <span className="text-gen-blue font-bold text-sm uppercase tracking-widest">{p.tech}</span>
              <h3 className="text-2xl font-bold mt-2 mb-4 group-hover:text-gen-blue transition-colors italic">
                {p.title}
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                {p.desc}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;