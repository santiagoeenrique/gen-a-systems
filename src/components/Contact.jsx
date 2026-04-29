import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const form = useRef();
  const [enviado, setEnviado] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm('service_fzspv8g', 'template_gr0tn8b', form.current, '5f9Z-kdQ0BrE8xjCv')
      .then((result) => {
          setEnviado(true);
          form.current.reset();
          setTimeout(() => setEnviado(false), 5000);
      }, (error) => {
          console.log(error.text);
          alert("Hubo un error, intentá de nuevo.");
      });
  };

  return (
    <section id="contacto" className="py-24 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        
        {/* Cuadrado con bordes redondeados y fondo oscuro */}
        <div className="bg-[#0f1115] rounded-[3.5rem] p-8 md:p-20 shadow-2xl">
          
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              Iniciemos tu <span className="text-gen-blue">Transformación</span>
            </h2>
            <p className="text-gray-400 text-lg">Contanos sobre tu negocio y cómo podemos ayudarte.</p>
          </div>

          <form ref={form} onSubmit={sendEmail} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Input Nombre */}
            <div className="flex flex-col">
              <input 
                type="text" 
                name="name" 
                required 
                className="p-5 bg-[#1a1d23] border border-white/5 rounded-2xl focus:border-gen-blue outline-none transition text-white placeholder:text-gray-500" 
                placeholder="Tu Nombre" 
              />
            </div>

            {/* Input Email */}
            <div className="flex flex-col">
              <input 
                type="email" 
                name="email" 
                required 
                className="p-5 bg-[#1a1d23] border border-white/5 rounded-2xl focus:border-gen-blue outline-none transition text-white placeholder:text-gray-500" 
                placeholder="Email de contacto" 
              />
            </div>

            {/* Mensaje - Ancho completo */}
            <div className="md:col-span-2">
              <textarea 
                name="message" 
                required 
                rows="5" 
                className="w-full p-5 bg-[#1a1d23] border border-white/5 rounded-2xl focus:border-gen-blue outline-none transition text-white placeholder:text-gray-500 resize-none" 
                placeholder="Contanos sobre tu proyecto"
              ></textarea>
            </div>
            
            {/* Botón - Ancho completo */}
            <div className="md:col-span-2 mt-4">
              <button 
                type="submit" 
                disabled={enviado}
                className={`w-full font-bold py-5 rounded-2xl transition-all text-lg shadow-lg ${
                  enviado 
                  ? 'bg-green-600 text-white' 
                  : 'bg-[#1e3a8a] text-white hover:bg-gen-blue'
                }`}
              >
                {enviado ? '¡Mensaje Enviado! ✓' : 'Enviar Propuesta'}
              </button>
            </div>
          </form>
        </div>

      </div>
    </section>
  );
};

export default Contact;