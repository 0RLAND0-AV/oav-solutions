const services = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
    title: 'Automatización Empresarial con n8n',
    description:
      'Diseñamos e implementamos flujos de trabajo automáticos que integran tus herramientas existentes: CRM, ERP, WhatsApp Business, bases de datos, APIs externas y más. Liberamos tiempo valioso de tu equipo eliminando tareas repetitivas.',
    benefits: [
      'Integración con +400 aplicaciones',
      'Reducción de 70% en tiempo operativo',
      'Documentación completa incluida',
      'Capacitación del equipo'
    ],
    tags: ['n8n', 'Webhooks', 'APIs', 'Zapier Alternative', 'WhatsApp Business'],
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
      'Aplicaciones web modernas y escalables diseñadas para tus necesidades específicas. Desde landing pages optimizadas para conversión hasta sistemas internos complejos con gestión de usuarios, pagos y reportes avanzados.',
    benefits: [
      'Diseño responsive garantizado',
      'SEO optimizado desde el inicio',
      'Velocidad de carga <2 segundos',
      'Hosting y dominio incluido'
    ],
    tags: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'AWS'],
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
      'Implementamos soluciones de Inteligencia Artificial que generan valor real para tu negocio: chatbots inteligentes con tu información, análisis automático de documentos, asistentes virtuales personalizados y más.',
    benefits: [
      'Chatbots 24/7 con IA',
      'Respuestas basadas en tu data',
      'Reducción de costos de atención',
      'Análisis y mejora continua'
    ],
    tags: ['OpenAI', 'Claude API', 'RAG', 'Agentes IA', 'Fine-tuning'],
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
          <span className="text-cyan-400 text-xs font-semibold tracking-widest uppercase">Nuestros Servicios</span>
          <h2
            id="services-heading"
            className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Soluciones completas para tu empresa
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-base">
            Cada proyecto incluye análisis inicial gratuito, propuesta técnica detallada y garantía de satisfacción. Sin sorpresas, sin costos ocultos.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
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
              <p className="text-gray-400 text-sm leading-relaxed mb-5">
                {service.description}
              </p>

              {/* Benefits */}
              <div className="mb-6 space-y-2">
                {service.benefits.map(benefit => (
                  <div key={benefit} className="flex items-start gap-2">
                    <svg className={`w-4 h-4 mt-0.5 flex-shrink-0 ${service.accent}`} fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-300 text-xs">{benefit}</span>
                  </div>
                ))}
              </div>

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

        {/* Process section */}
        <div className="mt-20 bg-white/[0.02] border border-white/5 rounded-2xl p-8 md:p-10">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-8 text-center" style={{ fontFamily: 'Syne, sans-serif' }}>
            Nuestro proceso de trabajo
          </h3>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Consultoría inicial',
                desc: 'Llamada de 30 min para entender tus necesidades y objetivos. Sin costo.',
              },
              {
                step: '02',
                title: 'Propuesta técnica',
                desc: 'Documento detallado con alcance, tecnologías, timeline y presupuesto.',
              },
              {
                step: '03',
                title: 'Desarrollo e iteración',
                desc: 'Implementación con entregas parciales para tu feedback y ajustes.',
              },
              {
                step: '04',
                title: 'Entrega y soporte',
                desc: 'Lanzamiento, documentación, capacitación y soporte post-entrega.',
              },
            ].map((phase) => (
              <div key={phase.step} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 font-bold text-lg mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
                  {phase.step}
                </div>
                <h4 className="text-white font-semibold mb-2 text-sm">{phase.title}</h4>
                <p className="text-gray-500 text-xs leading-relaxed">{phase.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
