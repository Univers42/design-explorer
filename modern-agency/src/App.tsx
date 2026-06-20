import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { Capabilities } from "./components/Capabilities"
import { Projects } from "./components/Projects"
import { Pricing } from "./components/Pricing"
import { Faq } from "./components/Faq"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="relative min-h-screen bg-night-950 text-ink">
      <Nav />
      <main>
        <Hero />
        <Capabilities />
        <Projects />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
