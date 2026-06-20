import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { Marquee } from "./components/Marquee"
import { Stats } from "./components/Stats"
import { Features } from "./components/Features"
import { Method } from "./components/Method"
import { Pricing } from "./components/Pricing"
import { Faq } from "./components/Faq"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-white text-black">
      <div className="paper-noise" aria-hidden />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Stats />
        <Features />
        <Method />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
