const Navbar = () => {
  return (
    <nav className="fixed w-full z-50 top-0 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="text-2xl font-black tracking-tighter">
          GEN-A <span className="text-gen-blue">SYSTEMS</span>
        </div>
        
        <div className="hidden md:flex gap-8 font-medium text-gray-600">
          <a href="#servicios" className="hover:text-gen-blue transition">Servicios</a>
          <a href="#proyectos" className="hover:text-gen-blue transition">Proyectos</a>
          <a href="#contacto" className="hover:text-gen-blue transition">Contacto</a>
        </div>

        <button className="bg-gen-blue text-white px-6 py-2.5 rounded-full font-bold text-sm hover:bg-black transition">
          Empezar Proyecto
        </button>
      </div>
    </nav>
  )
}

export default Navbar