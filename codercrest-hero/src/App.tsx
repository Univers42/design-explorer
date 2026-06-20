import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { Capabilities } from "@/components/Capabilities"
import { Console } from "@/components/Console"
import { Pricing } from "@/components/Pricing"
import { Faq } from "@/components/Faq"
import { Contact } from "@/components/Contact"
import { Footer } from "@/components/Footer"

export default function App() {
  return (
    <div className="relative min-h-screen bg-[var(--color-bg)] text-[var(--color-ink)]">
      <Nav />
      <main>
        <Hero />
        <Capabilities />
        <Console />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
