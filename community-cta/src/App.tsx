import { useReveal } from "@/lib/useReveal"
import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { LogoStrip } from "./components/LogoStrip"
import { Features } from "./components/Features"
import { Inside } from "./components/Inside"
import { Stats } from "./components/Stats"
import { Faq } from "./components/Faq"
import { FinalCta } from "./components/FinalCta"
import { Footer } from "./components/Footer"

export default function App() {
  useReveal()
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main>
        <Hero />
        <LogoStrip />
        <Features />
        <Inside />
        <Stats />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  )
}
