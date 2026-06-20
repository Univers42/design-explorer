import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { Features } from "./components/Features"
import { Spaces } from "./components/Spaces"
import { Telemetry } from "./components/Telemetry"
import { Pricing } from "./components/Pricing"
import { Faq } from "./components/Faq"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="relative min-h-screen">
      {/* Deep-space world that lives behind every glass surface */}
      <div className="space-canvas" aria-hidden />
      <div className="starfield" aria-hidden />

      <Nav />
      <main>
        <Hero />
        <Features />
        <Spaces />
        <Telemetry />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
