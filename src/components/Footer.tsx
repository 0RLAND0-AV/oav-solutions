import { Link } from 'react-router-dom'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/5 bg-[#070809]">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <span className="text-white font-bold text-base" style={{ fontFamily: 'Syne, sans-serif' }}>
            OAV <span className="text-cyan-400">Solutions</span>
          </span>
          <span className="text-gray-600 text-xs">Quillacollo, Cochabamba, Bolivia</span>
        </div>

        {/* Legal links */}
        <nav className="flex items-center gap-6" aria-label="Links legales">
          <Link
            to="/privacy"
            className="text-gray-500 hover:text-cyan-400 text-sm transition-colors"
          >
            Política de Privacidad
          </Link>
          <Link
            to="/terms-of-service"
            className="text-gray-500 hover:text-cyan-400 text-sm transition-colors"
          >
            Términos de Servicio
          </Link>
        </nav>

        {/* Copyright */}
        <p className="text-gray-600 text-xs text-center md:text-right">
          © {year} OAV Solutions. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}
