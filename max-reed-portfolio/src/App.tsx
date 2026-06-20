import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { BentoGrid } from "./components/BentoGrid"
import { Work } from "./components/Work"
import { Stack } from "./components/Stack"
import { Services } from "./components/Services"
import { Faq } from "./components/Faq"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="relative min-h-screen bg-void text-ink">
      {/* CRT atmosphere overlays */}
      <div className="crt-lines" aria-hidden />
      <div className="crt-flicker" aria-hidden />
      <div className="crt-scanbeam" aria-hidden />

      <Nav />
      <main>
        <Hero />
        <BentoGrid />
        <Work />
        <Stack />
        <Services />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
