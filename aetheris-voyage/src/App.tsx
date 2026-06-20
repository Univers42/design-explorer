import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { Marquee } from "./components/Marquee"
import { Journeys } from "./components/Journeys"
import { Process } from "./components/Process"
import { Editions } from "./components/Editions"
import { Faq } from "./components/Faq"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="relative min-h-screen bg-cream text-ink">
      {/* global analog film overlays */}
      <div aria-hidden="true" className="grain-overlay" />
      <div aria-hidden="true" className="scanlines" />

      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Journeys />
        <Process />
        <Editions />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
