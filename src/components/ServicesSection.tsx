const services = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
    title: 'Automatización con n8n',
    description:
      'Diseño y despliego flujos de trabajo automáticos que conectan tus apps, APIs y bases de datos. Olvídate de las tareas repetitivas y enfócate en crecer.',
    tags: ['n8n', 'Webhooks', 'APIs', 'CRM', 'WhatsApp'],
    color: 'from-cyan-500/10 to-cyan-500/0 border-cyan-500/20',
    accent: 'text-cyan-400',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
      </svg>
    ),
    title: 'Desarrollo Web Fullstack',
    description:
      'Aplicaciones web rápidas, escalables y con buen diseño. Desde landing pages que convierten hasta sistemas internos con lógica compleja.',
    tags: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'Vite'],
    color: 'from-blue-500/10 to-blue-500/0 border-blue-500/20',
    accent: 'text-blue-400',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.847a4.5 4.5 0 003.09 3.09L15.75 12l-2.847.813a4.5 4.5 0 00-3.09 3.09z" />
      </svg>
    ),
    title: 'Integración Estratégica de IA',
    description:
      'Incorporo modelos de lenguaje, chatbots inteligentes y pipelines de IA generativa directamente en tu producto o proceso de negocio.',
    tags: ['OpenAI', 'LangChain', 'Embeddings', 'RAG', 'Agentes'],
    color: 'from-violet-500/10 to-violet-500/0 border-violet-500/20',
    accent: 'text-violet-400',
  },
]

export default function ServicesSection() {
  return (
    <section id="servicios" className="py-24 px-6 relative" aria-labelledby="services-heading">
      {/* Subtle divider glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent to-cyan-500/30" />

      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-cyan-400 text-xs font-semibold tracking-widest uppercase">Servicios</span>
          <h2
            id="services-heading"
            className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Lo que puedo hacer por ti
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-base">
            Soluciones técnicas con enfoque práctico. Sin complicaciones, con resultados reales.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service) => (
            <article
              key={service.title}
              className={`relative rounded-2xl border bg-gradient-to-b p-7 ${service.color} hover:scale-[1.02] transition-transform duration-300 group overflow-hidden`}
            >
              {/* Icon */}
              <div className={`${service.accent} mb-5`} aria-hidden="true">
                {service.icon}
              </div>

              {/* Content */}
              <h3
                className="text-white text-xl font-bold mb-3"
                style={{ fontFamily: 'Syne, sans-serif' }}
              >
                {service.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {service.tags.map(tag => (
                  <span
                    key={tag}
                    className="text-xs bg-white/5 text-gray-400 border border-white/8 rounded-md px-2.5 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Hover glow corner */}
              <div className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full bg-current opacity-0 group-hover:opacity-5 blur-2xl transition-opacity duration-500" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
