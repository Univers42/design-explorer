import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { Marquee } from "./components/Marquee"
import { Features } from "./components/Features"
import { HowItWorks } from "./components/HowItWorks"
import { Pricing } from "./components/Pricing"
import { Faq } from "./components/Faq"
import { CtaBanner } from "./components/CtaBanner"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Features />
        <HowItWorks />
        <Pricing />
        <Faq />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  )
}
