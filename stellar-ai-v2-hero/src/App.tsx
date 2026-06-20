import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { Marquee } from "./components/Marquee"
import { Features } from "./components/Features"
import { Showcase } from "./components/Showcase"
import { Pricing } from "./components/Pricing"
import { Faq } from "./components/Faq"
import { Cta } from "./components/Cta"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-bau-canvas">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Features />
        <Showcase />
        <Pricing />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </div>
  )
}
