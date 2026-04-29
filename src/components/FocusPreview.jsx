import React from 'react';

const FocusPreview = () => {
  // Datos simulados para dar sensación de "App Viva"
  const turnos = [
    { hora: "09:00", p: "Guzmán, Facundo", estado: "En espera" },
    { hora: "09:45", p: "Paez, Lucía", estado: "Confirmado" },
    { hora: "10:30", p: "Sosa, Marcos", estado: "Pendiente" },
  ];

  return (
    <div className="w-full h-full bg-slate-50 p-4 font-sans flex flex-col pointer-events-none select-none">
      {/* Barra Superior Simulada */}
      <div className="flex justify-between items-center mb-6 bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-400"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
          <div className="w-3 h-3 rounded-full bg-green-400"></div>
        </div>
        <div className="h-2 w-24 bg-slate-200 rounded-full"></div>
      </div>

      {/* Cuerpo de la Agenda */}
      <div className="space-y-3">
        {turnos.map((t, i) => (
          <div key={i} className="bg-white p-4 rounded-2xl border border-slate-100 flex justify-between items-center animate-pulse" style={{ animationDelay: `${i * 0.5}s` }}>
            <div className="flex flex-col gap-1">
              <span className="text-xs font-bold text-gen-blue uppercase">{t.hora}</span>
              <span className="text-sm font-semibold text-slate-700">{t.p}</span>
            </div>
            <div className={`h-2 w-12 rounded-full ${i === 0 ? 'bg-gen-blue' : 'bg-slate-200'}`}></div>
          </div>
        ))}
      </div>

      {/* Botón Flotante Simulado */}
      <div className="mt-auto flex justify-end">
        <div className="w-12 h-12 bg-gen-blue rounded-2xl shadow-lg shadow-gen-blue/20 flex items-center justify-center">
          <div className="w-6 h-0.5 bg-white rounded-full absolute"></div>
          <div className="w-0.5 h-6 bg-white rounded-full absolute"></div>
        </div>
      </div>
    </div>
  );
};

export default FocusPreview;