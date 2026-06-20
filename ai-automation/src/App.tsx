import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { Statement } from "./components/Statement"
import { Services } from "./components/Services"
import { Pipeline } from "./components/Pipeline"
import { Pricing } from "./components/Pricing"
import { Faq } from "./components/Faq"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"
import { FixedUI } from "./components/FixedUI"

export default function App() {
  return (
    <div className="relative min-h-screen bg-[--color-bg] text-[--color-ink]">
      <Nav />
      <main>
        <Hero />
        <Statement />
        <Services />
        <Pipeline />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <FixedUI />
    </div>
  )
}
