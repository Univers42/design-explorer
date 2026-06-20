import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { LogoMarquee } from "./components/LogoMarquee"
import { Features } from "./components/Features"
import { UseCases } from "./components/UseCases"
import { Stats } from "./components/Stats"
import { Comparison } from "./components/Comparison"
import { Pricing } from "./components/Pricing"
import { Faq } from "./components/Faq"
import { EarlyAccess } from "./components/EarlyAccess"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="min-h-screen w-full bg-[#ededed]">
      <Nav />
      <main>
        <Hero />
        <LogoMarquee />
        <Features />
        <UseCases />
        <Stats />
        <Comparison />
        <Pricing />
        <Faq />
        <EarlyAccess />
      </main>
      <Footer />
    </div>
  )
}
