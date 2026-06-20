import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { Marquee } from "@/components/Marquee"
import { Features } from "@/components/Features"
import { HowItWorks } from "@/components/HowItWorks"
import { Showcase } from "@/components/Showcase"
import { Stats } from "@/components/Stats"
import { Pricing } from "@/components/Pricing"
import { Faq } from "@/components/Faq"
import { Contact } from "@/components/Contact"
import { Footer } from "@/components/Footer"

export default function App() {
  return (
    <div className="grain-fixed min-h-dvh bg-background text-foreground">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Features />
        <HowItWorks />
        <Showcase />
        <Stats />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
