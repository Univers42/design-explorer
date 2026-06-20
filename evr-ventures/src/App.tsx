import { Hero } from "./components/Hero"
import { StickyNav } from "./components/StickyNav"
import { TrustBand, Approach, Portfolio, Testimonials } from "./components/Sections"
import { Faq } from "./components/Faq"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <StickyNav />
      <main>
        <Hero />
        <TrustBand />
        <Approach />
        <Portfolio />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
