import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { Metrics } from "./components/Metrics"
import { Trust } from "./components/Trust"
import { Pricing } from "./components/Pricing"
import { Testimonials } from "./components/Testimonials"
import { Faq } from "./components/Faq"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--color-paper)] text-[var(--color-fg)]">
      <Nav />
      <main>
        <Hero />
        <Metrics />
        <Pricing />
        <Trust />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
