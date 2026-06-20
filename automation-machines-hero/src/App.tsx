import Nav from "@/components/Nav"
import Hero from "@/components/Hero"
import Marquee from "@/components/Marquee"
import Capabilities from "@/components/Capabilities"
import Machines from "@/components/Machines"
import HowItWorks from "@/components/HowItWorks"
import Pricing from "@/components/Pricing"
import Faq from "@/components/Faq"
import Contact from "@/components/Contact"
import Footer from "@/components/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-on-background)]">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Capabilities />
        <Machines />
        <HowItWorks />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
