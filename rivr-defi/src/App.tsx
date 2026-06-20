import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { Ticker } from "./components/Ticker"
import { Metrics } from "./components/Metrics"
import { Features } from "./components/Features"
import { Protocol } from "./components/Protocol"
import { Pricing } from "./components/Pricing"
import { Faq } from "./components/Faq"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="crt-scanlines crt-flicker relative min-h-screen bg-void text-ink">
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <Metrics />
        <Features />
        <Protocol />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
