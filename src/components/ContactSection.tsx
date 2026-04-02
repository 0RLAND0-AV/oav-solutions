export default function ContactSection() {
  return (
    <section id="contacto" className="py-24 px-6 relative" aria-labelledby="contact-heading">
      {/* Glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-96 h-48 rounded-full bg-cyan-500/5 blur-3xl" />
      </div>

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <span className="text-cyan-400 text-xs font-semibold tracking-widest uppercase">Contacto</span>
        <h2
          id="contact-heading"
          className="text-4xl md:text-5xl font-bold text-white mt-3 mb-5"
          style={{ fontFamily: 'Syne, sans-serif' }}
        >
          ¿Tienes un proyecto en mente?
        </h2>
        <p className="text-gray-400 text-lg mb-10 leading-relaxed">
          Cuéntame qué necesitas. Respondo rápido y sin rodeos.
        </p>

        <a
          href="mailto:pablogamo666@gmail.com"
          className="inline-flex items-center gap-3 bg-cyan-500 hover:bg-cyan-400 text-[#0a0b0f] font-bold text-lg px-8 py-4 rounded-2xl transition-all duration-200 shadow-xl shadow-cyan-500/30 hover:shadow-cyan-400/40 hover:-translate-y-1 group"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
          </svg>
          pablogamo666@gmail.com
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>

        <p className="text-gray-600 text-sm mt-5">
          📍 Quillacollo, Cochabamba, Bolivia
        </p>
      </div>
    </section>
  )
}
