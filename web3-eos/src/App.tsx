import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { Marquee } from "./components/Marquee"
import { Stats } from "./components/Stats"
import { Features } from "./components/Features"
import { Steps } from "./components/Steps"
import { Pricing } from "./components/Pricing"
import { Faq } from "./components/Faq"
import { Waitlist } from "./components/Waitlist"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#0a0014] text-[var(--color-fg)]">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Stats />
        <Features />
        <Steps />
        <Pricing />
        <Faq />
        <Waitlist />
      </main>
      <Footer />
    </div>
  )
}
