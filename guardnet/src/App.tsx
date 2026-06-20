import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { SecuritySection } from "@/components/SecuritySection"
import { Features } from "@/components/Features"
import { Offerings } from "@/components/Offerings"
import { TrustStrip } from "@/components/TrustStrip"
import { Pricing } from "@/components/Pricing"
import { Faq } from "@/components/Faq"
import { Contact } from "@/components/Contact"
import { Footer } from "@/components/Footer"

export default function App() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center overflow-x-hidden bg-black text-white">
      <Nav />

      {/* Full-bleed hero */}
      <Hero />

      {/* Remaining sections in a constrained container */}
      <main className="w-full max-w-[1400px]">
        <Features />
        <SecuritySection />
        <Offerings />
        <TrustStrip />
        <Pricing />
        <Faq />
        <Contact />
      </main>

      <div className="w-full max-w-[1400px]">
        <Footer />
      </div>
    </div>
  )
}
