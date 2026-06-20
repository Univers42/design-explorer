import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { Marquee } from "./components/Marquee"
import { Principles } from "./components/Principles"
import { Calculator } from "./components/Calculator"
import { Process } from "./components/Process"
import { Work } from "./components/Work"
import { Pricing } from "./components/Pricing"
import { Faq } from "./components/Faq"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-paper text-ink antialiased">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Principles />
        <Calculator />
        <Process />
        <Work />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
