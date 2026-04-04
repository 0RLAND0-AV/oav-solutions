import { Link } from 'react-router-dom'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/5 bg-[#070809]">
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Main footer content */}
        <div className="grid md:grid-cols-4 gap-10 mb-10">
          {/* Brand column */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500/30 to-blue-600/20 flex items-center justify-center">
                <span className="text-cyan-400 font-bold text-base" style={{ fontFamily: 'Syne, sans-serif' }}>OAV</span>
              </div>
              <div className="flex flex-col">
                <span className="text-white font-bold text-base leading-none" style={{ fontFamily: 'Syne, sans-serif' }}>
                  OAV Solutions
                </span>
                <span className="text-gray-600 text-[10px] tracking-wide">Automatización Empresarial</span>
              </div>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs mb-4">
              Especialistas en automatización con n8n, desarrollo web y soluciones de IA para empresas.
            </p>
            <div className="flex items-center gap-2 text-gray-600 text-xs">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
              </svg>
              Quillacollo, Cochabamba, Bolivia
            </div>
          </div>

          {/* Services column */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Servicios</h3>
            <ul className="space-y-2.5">
              {[
                'Automatización con n8n',
                'Desarrollo Web',
                'Integración de IA',
                'Consultoría Técnica',
              ].map(service => (
                <li key={service}>
                  <a href="#servicios" className="text-gray-500 hover:text-cyan-400 text-sm transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company column */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Empresa</h3>
            <ul className="space-y-2.5">
              <li>
                <a href="#sobre-mi" className="text-gray-500 hover:text-cyan-400 text-sm transition-colors">
                  Sobre Nosotros
                </a>
              </li>
              <li>
                <a href="#contacto" className="text-gray-500 hover:text-cyan-400 text-sm transition-colors">
                  Contacto
                </a>
              </li>
              <li>
                <Link to="/privacy" className="text-gray-500 hover:text-cyan-400 text-sm transition-colors">
                  Privacidad
                </Link>
              </li>
              <li>
                <Link to="/terms-of-service" className="text-gray-500 hover:text-cyan-400 text-sm transition-colors">
                  Términos
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-xs text-center md:text-left">
            © {year} OAV Solutions. Todos los derechos reservados.
          </p>
          
          <div className="flex items-center gap-4">
            <a
              href="mailto:contacto@oavsolutions.lat"
              className="text-gray-500 hover:text-cyan-400 transition-colors"
              aria-label="Email"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
