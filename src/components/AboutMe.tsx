export default function AboutMe() {
  return (
    <section id="sobre-mi" className="py-24 px-6 relative" aria-labelledby="about-heading">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left: visual */}
          <div className="relative flex justify-center">
            {/* Avatar placeholder with initials */}
            <div className="relative w-64 h-64">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-cyan-500/20 to-blue-600/10 border border-cyan-500/20 rotate-3" />
              <div className="absolute inset-0 rounded-3xl bg-[#0d0f16] border border-white/5 flex items-center justify-center animate-float">
                <span
                  className="text-7xl font-extrabold grad-text"
                  style={{ fontFamily: 'Syne, sans-serif' }}
                >
                  OAV
                </span>
              </div>
            </div>

            {/* Floating badges */}
            <div className="absolute -bottom-4 -left-4 bg-[#111318] border border-cyan-500/20 rounded-xl px-4 py-2.5 shadow-xl shadow-black/40">
              <p className="text-xs text-gray-500 mb-0.5">Certificado en</p>
              <p className="text-sm text-white font-semibold" style={{ fontFamily: 'Syne, sans-serif' }}>n8n Expert</p>
            </div>
            
            <div className="absolute -top-4 -right-4 bg-[#111318] border border-blue-500/20 rounded-xl px-4 py-2.5 shadow-xl shadow-black/40">
              <p className="text-xs text-gray-500 mb-0.5">Ubicación</p>
              <p className="text-sm text-white font-semibold" style={{ fontFamily: 'Syne, sans-serif' }}>🇧🇴 Bolivia</p>
            </div>
          </div>

          {/* Right: text */}
          <div>
            <span className="text-cyan-400 text-xs font-semibold tracking-widest uppercase">Sobre Nosotros</span>
            <h2
              id="about-heading"
              className="text-4xl md:text-5xl font-bold text-white mt-3 mb-6 leading-tight"
              style={{ fontFamily: 'Syne, sans-serif' }}
            >
              Soluciones de automatización{' '}
              <span className="grad-text">para empresas reales</span>
            </h2>
            <div className="space-y-4 text-gray-400 text-base leading-relaxed">
              <p>
                <strong className="text-gray-200">OAV Solutions</strong> es un estudio boutique especializado en automatización empresarial y desarrollo de software a medida, con sede en Cochabamba, Bolivia.
              </p>
              <p>
                Trabajamos con empresas locales y regionales que buscan optimizar sus procesos mediante automatización inteligente con <strong className="text-gray-200">n8n</strong>, aplicaciones web escalables y la integración estratégica de <strong className="text-gray-200">Inteligencia Artificial</strong>.
              </p>
              <p>
                Nuestra metodología se enfoca en resultados medibles: reducción de tiempos operativos, eliminación de errores humanos y escalabilidad sin aumentar costos fijos. Sin rodeos técnicos innecesarios, solo soluciones que funcionan desde el día uno.
              </p>
              <p className="text-gray-300 font-medium">
                Respaldados por más de 5 años de experiencia técnica y un compromiso total con la satisfacción del cliente.
              </p>
            </div>

            {/* Values chips */}
            <div className="flex flex-wrap gap-3 mt-8">
              {[
                '✓ Entrega en tiempo',
                '✓ Código de calidad',
                '✓ Soporte continuo',
                '✓ Comunicación directa',
                '✓ Precios transparentes',
                '✓ Sin letra pequeña'
              ].map(v => (
                <span
                  key={v}
                  className="text-xs text-cyan-400/90 bg-cyan-500/5 border border-cyan-500/15 rounded-full px-3 py-1.5"
                >
                  {v}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
