import { DepthField } from "./components/DepthField"
import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { LogoStrip } from "./components/LogoStrip"
import { Features } from "./components/Features"
import { Security } from "./components/Security"
import { Capacity } from "./components/Capacity"
import { Pricing } from "./components/Pricing"
import { Faq } from "./components/Faq"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="relative min-h-screen">
      <DepthField />
      <Nav />
      <main>
        <Hero />
        <LogoStrip />
        <Features />
        <Security />
        <Capacity />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
