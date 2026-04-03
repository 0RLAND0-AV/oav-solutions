export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden noise-bg"
      aria-label="Sección principal"
    >
      {/* Background glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-cyan-500/5 blur-3xl animate-pulse-glow pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-blue-600/5 blur-3xl animate-pulse-glow pointer-events-none" style={{ animationDelay: '1.5s' }} />

      {/* Dot grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(34,211,238,0.08) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Gradient fade at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0b0f] to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-4 py-1.5 mb-8 animate-fade-in-up opacity-0" style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}>
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-cyan-400 text-xs font-medium tracking-widest uppercase">Disponible para nuevos proyectos</span>
        </div>

        {/* Headline */}
        <h1
          className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-[1.05] tracking-tight animate-fade-in-up opacity-0"
          style={{ fontFamily: 'Syne, sans-serif', animationDelay: '0.2s', animationFillMode: 'forwards' }}
        >
          Automatización Empresarial{' '}
          <span className="grad-text">que Genera Resultados</span>
        </h1>

        {/* Sub */}
        <p
          className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed animate-fade-in-up opacity-0"
          style={{ animationDelay: '0.35s', animationFillMode: 'forwards' }}
        >
          Transformamos procesos manuales en flujos automatizados inteligentes. Especializados en <strong className="text-gray-200">n8n</strong>, desarrollo web y soluciones de <strong className="text-gray-200">IA</strong> para empresas que buscan escalar sin fricciones.
        </p>

        {/* CTAs */}
        <div
          className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up opacity-0"
          style={{ animationDelay: '0.5s', animationFillMode: 'forwards' }}
        >
          <a
            href="#contacto"
            className="inline-flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-[#0a0b0f] font-bold px-7 py-3.5 rounded-xl transition-all duration-200 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-400/30 hover:-translate-y-0.5"
          >
            Solicitar Consultoría
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <a
            href="#servicios"
            className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white font-medium px-7 py-3.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5"
          >
            Ver Servicios
          </a>
        </div>

        {/* Stats strip */}
        <div
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto animate-fade-in-up opacity-0"
          style={{ animationDelay: '0.65s', animationFillMode: 'forwards' }}
        >
          {[
            { num: '5+', label: 'Años de experiencia', desc: 'En desarrollo y automatización' },
            { num: '100%', label: 'Proyectos entregados', desc: 'Cumplimiento garantizado' },
            { num: '24/7', label: 'Soporte técnico', desc: 'Para clientes activos' },
            { num: '48h', label: 'Tiempo de respuesta', desc: 'Promedio de implementación' },
          ].map(stat => (
            <div key={stat.label} className="flex flex-col items-center gap-1 p-4 rounded-xl bg-white/[0.02] border border-white/5">
              <span className="text-3xl font-bold grad-text" style={{ fontFamily: 'Syne, sans-serif' }}>{stat.num}</span>
              <span className="text-gray-300 text-sm font-medium">{stat.label}</span>
              <span className="text-gray-600 text-xs text-center">{stat.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
