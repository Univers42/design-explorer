import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { LogoStrip } from "@/components/LogoStrip"
import { Features } from "@/components/Features"
import { Method } from "@/components/Method"
import { Showcase } from "@/components/Showcase"
import { Pricing } from "@/components/Pricing"
import { Faq } from "@/components/Faq"
import { Contact } from "@/components/Contact"
import { Footer } from "@/components/Footer"

export default function App() {
  return (
    <div className="min-h-dvh text-foreground">
      <Nav />
      <main>
        <Hero />
        <LogoStrip />
        <Features />
        <Method />
        <Showcase />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
