import Nav from "@/components/Nav"
import Ticker from "@/components/Ticker"
import ScrubHero from "@/components/ScrubHero"
import EngineDemo from "@/components/EngineDemo"
import Capabilities from "@/components/Capabilities"
import Stats from "@/components/Stats"
import Pricing from "@/components/Pricing"
import Faq from "@/components/Faq"
import Contact from "@/components/Contact"
import Footer from "@/components/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Nav />
      <main className="pt-16">
        <ScrubHero />
        <Ticker />
        <EngineDemo />
        <Capabilities />
        <Stats />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
