import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { Marquee } from "./components/Marquee"
import { Features } from "./components/Features"
import { Platform } from "./components/Platform"
import { Projects } from "./components/Projects"
import { Pricing } from "./components/Pricing"
import { Faq } from "./components/Faq"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="snap-y-blocks">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Features />
        <Platform />
        <Projects />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
