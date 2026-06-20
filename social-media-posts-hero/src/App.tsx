import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { Showcase } from "@/components/Showcase"
import { Features } from "@/components/Features"
import { Pricing } from "@/components/Pricing"
import { Faq } from "@/components/Faq"
import { CtaForm } from "@/components/CtaForm"
import { Footer } from "@/components/Footer"

export default function App() {
  return (
    <div className="min-h-screen overflow-x-clip">
      <Nav />
      <main>
        <Hero />
        <Showcase />
        <Features />
        <Pricing />
        <Faq />
        <CtaForm />
      </main>
      <Footer />
    </div>
  )
}
