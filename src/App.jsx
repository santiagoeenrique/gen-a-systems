import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import TechStack from './components/TechStack'
import Services from './components/Services'
import Projects from './components/Projects'
import Process from './components/Process'
import FAQ from './components/FAQ'
import CtaBanner from './components/CtaBanner'
import Contact from './components/Contact'
import FloatingCTA from './components/FloatingCTA'
import './index.css'

function App() {
  return (
    <div className="min-h-screen bg-white bg-grid-pattern selection:bg-gen-blue selection:text-white">
      <Navbar />
      <FloatingCTA />
      <main>
        <Hero />
        <Stats />
        <TechStack />
        <Services />
        <Process />
        <Projects />
        <FAQ />
        <CtaBanner />
        <Contact /> 
      </main>
      
      <footer className="bg-gen-black text-white py-16 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 border-b border-white/10 pb-12">
          <div>
            <div className="text-2xl font-black mb-6 text-white">
              GEN-A <span className="text-gen-blue">SYSTEMS</span>
            </div>
            <p className="text-gray-400 max-w-sm">
              Potenciamos empresas mediante el desarrollo de software a medida y 
              soluciones avanzadas de automatización con Inteligencia Artificial.
            </p>
          </div>
          <div className="flex flex-col md:items-end">
            <h4 className="font-bold mb-6 text-lg text-white">Navegación</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#servicios" className="hover:text-gen-blue transition">Servicios</a></li>
              <li><a href="#proyectos" className="hover:text-gen-blue transition">Proyectos</a></li>
              <li><a href="#contacto" className="hover:text-gen-blue transition">Contacto</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-xs">
          <p>© {new Date().getFullYear()} Gen-A Systems. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <span className="hover:text-white cursor-default transition">Privacy Policy</span>
            <span className="hover:text-white cursor-default transition">Terms of Service</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App