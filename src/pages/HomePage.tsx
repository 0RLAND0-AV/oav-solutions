import Hero from '../components/Hero'
import ServicesSection from '../components/ServicesSection'
import AboutMe from '../components/AboutMe'
import ContactSection from '../components/ContactSection'

export default function HomePage() {
  return (
    <main>
      <Hero />
      <ServicesSection />
      <AboutMe />
      <ContactSection />
    </main>
  )
}
