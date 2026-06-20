import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { TrustBar } from "@/components/TrustBar"
import { Stats } from "@/components/Stats"
import { Pricing } from "@/components/Pricing"
import { Why } from "@/components/Why"
import { Proof } from "@/components/Proof"
import { Faq } from "@/components/Faq"
import { Cta } from "@/components/Cta"
import { Footer } from "@/components/Footer"

export default function App() {
  return (
    <div className="relative min-h-screen">
      <Nav />
      <main>
        <Hero />
        <TrustBar />
        <Pricing />
        <Stats />
        <Why />
        <Proof />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </div>
  )
}
