export default function TrustSection() {
  return (
    <section className="py-16 px-6 border-y border-white/5 bg-white/[0.01]">
      <div className="max-w-6xl mx-auto">
        {/* Technologies */}
        <div className="mb-12">
          <p className="text-center text-gray-500 text-xs font-medium tracking-widest uppercase mb-8">
            Tecnologías con las que trabajamos
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6 opacity-60">
            {[
              { name: 'n8n', logo: '⚡' },
              { name: 'React', logo: '⚛️' },
              { name: 'Node.js', logo: '🟢' },
              { name: 'TypeScript', logo: '🔷' },
              { name: 'PostgreSQL', logo: '🐘' },
              { name: 'OpenAI', logo: '🤖' },
              { name: 'AWS', logo: '☁️' },
              { name: 'Tailwind', logo: '💨' },
            ].map(tech => (
              <div key={tech.name} className="flex items-center gap-2 text-gray-400 hover:text-gray-200 transition-colors">
                <span className="text-2xl">{tech.logo}</span>
                <span className="font-medium text-sm">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { number: '5+', label: 'Años de experiencia' },
            { number: '50+', label: 'Proyectos completados' },
            { number: '100%', label: 'Clientes satisfechos' },
            { number: '24/7', label: 'Soporte disponible' },
          ].map(stat => (
            <div key={stat.label}>
              <div className="text-3xl md:text-4xl font-bold grad-text mb-2" style={{ fontFamily: 'Syne, sans-serif' }}>
                {stat.number}
              </div>
              <div className="text-gray-500 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
