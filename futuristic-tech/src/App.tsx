import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { Marquee } from "./components/Marquee"
import { Showcase } from "./components/Showcase"
import { Features } from "./components/Features"
import { Pricing } from "./components/Pricing"
import { Faq } from "./components/Faq"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-void text-ink">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Showcase />
        <Features />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
