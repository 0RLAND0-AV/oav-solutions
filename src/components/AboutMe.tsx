export default function AboutMe() {
  return (
    <section id="sobre-mi" className="py-24 px-6 relative" aria-labelledby="about-heading">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left: visual */}
          <div className="relative flex justify-center">
            {/* Avatar placeholder with initials */}
            <div className="relative w-56 h-56">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-cyan-500/20 to-blue-600/10 border border-cyan-500/20 rotate-3" />
              <div className="absolute inset-0 rounded-3xl bg-[#0d0f16] border border-white/5 flex items-center justify-center animate-float">
                <span
                  className="text-6xl font-extrabold grad-text"
                  style={{ fontFamily: 'Syne, sans-serif' }}
                >
                  OAV
                </span>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 md:right-8 bg-[#111318] border border-cyan-500/20 rounded-xl px-4 py-2.5 shadow-xl shadow-black/40">
              <p className="text-xs text-gray-500 mb-0.5">Estudiante · Último semestre</p>
              <p className="text-sm text-white font-semibold" style={{ fontFamily: 'Syne, sans-serif' }}>Ing. de Sistemas</p>
            </div>
          </div>

          {/* Right: text */}
          <div>
            <span className="text-cyan-400 text-xs font-semibold tracking-widest uppercase">Sobre mí</span>
            <h2
              id="about-heading"
              className="text-4xl md:text-5xl font-bold text-white mt-3 mb-6 leading-tight"
              style={{ fontFamily: 'Syne, sans-serif' }}
            >
              Hola, soy{' '}
              <span className="grad-text">Orlando AV</span>
            </h2>
            <div className="space-y-4 text-gray-400 text-base leading-relaxed">
              <p>
                Soy estudiante de último semestre de Ingeniería de Sistemas en Quillacollo, Bolivia, y fundador de <strong className="text-gray-200">OAV Solutions</strong>.
              </p>
              <p>
                Me especializo en automatización de procesos con <strong className="text-gray-200">n8n</strong>, desarrollo de aplicaciones web fullstack y la integración práctica de <strong className="text-gray-200">Inteligencia Artificial</strong> en negocios reales.
              </p>
              <p>
                Trabajo con una mentalidad de resolver problemas concretos: nada de buzzwords, solo soluciones que funcionen y generen valor real para tu empresa.
              </p>
            </div>

            {/* Values chips */}
            <div className="flex flex-wrap gap-3 mt-8">
              {['Orientado a resultados', 'Código limpio', 'Comunicación directa', 'Entrega a tiempo'].map(v => (
                <span
                  key={v}
                  className="text-xs text-cyan-400/80 bg-cyan-500/5 border border-cyan-500/15 rounded-full px-3 py-1"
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
