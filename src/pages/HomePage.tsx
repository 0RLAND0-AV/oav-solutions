import Hero from '../components/Hero'
import TrustSection from '../components/TrustSection'
import ServicesSection from '../components/ServicesSection'
import AboutMe from '../components/AboutMe'
import ContactSection from '../components/ContactSection'

export default function HomePage() {
  return (
    <main>
      <Hero />
      <TrustSection />
      <ServicesSection />
      <AboutMe />
      <ContactSection />
    </main>
  )
}
