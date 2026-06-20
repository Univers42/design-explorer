import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { Marquee } from "@/components/Marquee"
import { Capabilities } from "@/components/Capabilities"
import { Work } from "@/components/Work"
import { Aria } from "@/components/Aria"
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
        <Marquee />
        <Capabilities />
        <Work />
        <Aria />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
