export default function PrivacyPage() {
  const today = new Date().toLocaleDateString('es-BO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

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
            Política de Privacidad
          </h1>
          <p className="text-gray-500 text-sm">
            <strong className="text-gray-400">Última actualización:</strong> {today}
          </p>
          <div className="mt-6 h-px bg-gradient-to-r from-cyan-500/30 to-transparent" />
        </div>

        {/* Contenido */}
        <div className="space-y-10 text-gray-400 leading-relaxed">
          <p className="text-base">
            En <strong className="text-gray-200">OAV Solutions</strong>, propiedad de Orlando AV, con domicilio en
            Quillacollo, Cochabamba, Bolivia, nos tomamos muy en serio la privacidad de nuestros usuarios. Esta
            Política de Privacidad describe cómo recopilamos, utilizamos y protegemos la información personal que
            obtenemos a través de nuestro sitio web y de nuestros servicios de interacción automatizada mediante
            la WhatsApp Business API.
          </p>

          {/* Sección 1 */}
          <section aria-labelledby="privacy-s1">
            <h2
              id="privacy-s1"
              className="text-2xl font-bold text-white mb-4"
              style={{ fontFamily: 'Syne, sans-serif' }}
            >
              1. Información que Recopilamos
            </h2>
            <p className="mb-4">Recopilamos información de las siguientes maneras:</p>
            <ul className="space-y-3">
              <li className="flex gap-3">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" aria-hidden="true" />
                <span>
                  <strong className="text-gray-200">A través de nuestro sitio web:</strong> Datos de contacto
                  voluntarios (nombre, correo electrónico) si decides llenar un formulario de cotización.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" aria-hidden="true" />
                <span>
                  <strong className="text-gray-200">A través de WhatsApp Business API:</strong> Cuando interactúas
                  con nuestro chatbot automatizado, recopilamos tu número de teléfono, tu nombre de perfil de
                  WhatsApp y el contenido de tus mensajes para poder responder a tu consulta.
                </span>
              </li>
            </ul>
          </section>

          {/* Sección 2 */}
          <section aria-labelledby="privacy-s2">
            <h2
              id="privacy-s2"
              className="text-2xl font-bold text-white mb-4"
              style={{ fontFamily: 'Syne, sans-serif' }}
            >
              2. Finalidad del Tratamiento de Datos
            </h2>
            <p className="mb-4">Utilizamos la información recopilada exclusivamente para:</p>
            <ul className="space-y-3">
              {[
                'Proveer y gestionar los servicios de automatización, desarrollo web e IA contratados.',
                'Responder a consultas y soporte técnico de manera automática y personalizada vía WhatsApp o correo electrónico.',
                'Mejorar nuestros modelos de interacción de Inteligencia Artificial para ofrecer mejores respuestas.',
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Sección 3 */}
          <section aria-labelledby="privacy-s3">
            <h2
              id="privacy-s3"
              className="text-2xl font-bold text-white mb-4"
              style={{ fontFamily: 'Syne, sans-serif' }}
            >
              3. Compartición de Datos con Terceros
            </h2>
            <p className="mb-4">
              No vendemos ni alquilamos tus datos personales. Compartimos información solo con proveedores de
              servicios necesarios para nuestra operación, quienes están obligados a mantener la confidencialidad
              de los datos:
            </p>
            <ul className="space-y-3">
              {[
                {
                  title: 'Meta Platforms, Inc.',
                  desc: 'Como proveedor de la infraestructura de la WhatsApp Business API.',
                },
                {
                  title: 'Vercel Inc.',
                  desc: 'Como proveedor de hosting de este sitio web.',
                },
                {
                  title: 'Proveedores de IA (ej. OpenAI, Twilio)',
                  desc: 'Solo en el caso de que la solución contratada requiera el procesamiento de texto o voz mediante sus APIs, enviando únicamente la información necesaria para la ejecución del servicio.',
                },
              ].map((item) => (
                <li key={item.title} className="flex gap-3">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="text-gray-200">{item.title}:</strong> {item.desc}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* Sección 4 */}
          <section aria-labelledby="privacy-s4">
            <h2
              id="privacy-s4"
              className="text-2xl font-bold text-white mb-4"
              style={{ fontFamily: 'Syne, sans-serif' }}
            >
              4. Tus Derechos
            </h2>
            <p>
              Como titular de los datos, tienes derecho a acceder, rectificar, limitar o solicitar la eliminación
              de tu información personal. Puedes ejercer estos derechos enviando un correo electrónico a{' '}
              <a
                href="mailto:contacto@oavsolutions.lat"
                className="text-cyan-400 hover:text-cyan-300 underline underline-offset-2 transition-colors"
              >
                contacto@oavsolutions.lat
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}
