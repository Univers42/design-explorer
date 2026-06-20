import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { Marquee } from "./components/Marquee"
import { Features } from "./components/Features"
import { Products } from "./components/Products"
import { Stats } from "./components/Stats"
import { Pricing } from "./components/Pricing"
import { Faq } from "./components/Faq"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-void text-paper">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Features />
        <Products />
        <Stats />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
