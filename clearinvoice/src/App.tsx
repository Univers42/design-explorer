import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { Marquee } from "./components/Marquee"
import { Stats } from "./components/Stats"
import { Features } from "./components/Features"
import { Pricing } from "./components/Pricing"
import { Reviews } from "./components/Reviews"
import { Faq } from "./components/Faq"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Stats />
        <Features />
        <Pricing />
        <Reviews />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
