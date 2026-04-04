export default function TermsPage() {
  return (
    <main className="min-h-screen pt-28 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header decorativo */}
        <div className="mb-12">
          <span className="text-cyan-400 text-xs font-semibold tracking-widest uppercase">Legal</span>
          <h1
            className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Términos de Servicio
          </h1>
          <div className="mt-6 h-px bg-gradient-to-r from-cyan-500/30 to-transparent" />
        </div>

        <div className="space-y-10 text-gray-400 leading-relaxed">
          <p className="text-base">
            Bienvenido a <strong className="text-gray-200">OAV Solutions</strong>. Al acceder a nuestra web o
            utilizar nuestros servicios de automatización e IA, aceptas estos términos.
          </p>

          {/* Sección 1 */}
          <section aria-labelledby="terms-s1">
            <h2
              id="terms-s1"
              className="text-2xl font-bold text-white mb-4"
              style={{ fontFamily: 'Syne, sans-serif' }}
            >
              1. Servicios
            </h2>
            <p>
              OAV Solutions proporciona consultoría y desarrollo en automatización (n8n), desarrollo web e
              integración de IA. Los detalles específicos de cada proyecto se acordarán en un contrato de
              servicio separado.
            </p>
          </section>

          {/* Sección 2 */}
          <section aria-labelledby="terms-s2">
            <h2
              id="terms-s2"
              className="text-2xl font-bold text-white mb-4"
              style={{ fontFamily: 'Syne, sans-serif' }}
            >
              2. Responsabilidad
            </h2>
            <p>
              Como estudiante de último semestre de Ingeniería de Sistemas que opera como profesional
              independiente, Orlando AV (OAV Solutions) se compromete a aplicar el máximo conocimiento técnico
              en cada proyecto. No obstante, no nos hacemos responsables de interrupciones de servicio causadas
              por fallos en plataformas de terceros (como Meta, OpenAI o proveedores de hosting).
            </p>
          </section>

          {/* Sección 3 */}
          <section aria-labelledby="terms-s3">
            <h2
              id="terms-s3"
              className="text-2xl font-bold text-white mb-4"
              style={{ fontFamily: 'Syne, sans-serif' }}
            >
              3. Propiedad Intelectual
            </h2>
            <p>
              Todo el código y soluciones desarrolladas a medida son propiedad del cliente una vez liquidado
              el servicio, excepto los módulos base o librerías de propiedad de OAV Solutions o de terceros.
            </p>
          </section>

          {/* Contacto */}
          <div className="mt-10 p-5 rounded-xl bg-white/3 border border-white/8">
            <p className="text-sm text-gray-500">
              ¿Tienes preguntas sobre estos términos? Escríbenos a{' '}
              <a
                href="mailto:contacto@oavsolutions.lat"
                className="text-cyan-400 hover:text-cyan-300 underline underline-offset-2 transition-colors"
              >
                contacto@oavsolutions.lat
              </a>
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
