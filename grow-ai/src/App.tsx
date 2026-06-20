import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { LogoStrip } from "@/components/LogoStrip"
import { Stats } from "@/components/Stats"
import { Features } from "@/components/Features"
import { HowItWorks } from "@/components/HowItWorks"
import { Pricing } from "@/components/Pricing"
import { Faq } from "@/components/Faq"
import { Contact } from "@/components/Contact"
import { Footer } from "@/components/Footer"

export default function App() {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <Nav />
      <main>
        <Hero />
        <LogoStrip />
        <Stats />
        <Features />
        <HowItWorks />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
