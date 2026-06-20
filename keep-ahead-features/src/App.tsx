import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { Features } from "./components/Features"
import { HowItWorks } from "./components/HowItWorks"
import { Pricing } from "./components/Pricing"
import { Faq } from "./components/Faq"
import { CtaForm } from "./components/CtaForm"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="relative min-h-screen bg-ink text-fg">
      <Nav />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Pricing />
        <Faq />
        <CtaForm />
      </main>
      <Footer />
    </div>
  )
}
