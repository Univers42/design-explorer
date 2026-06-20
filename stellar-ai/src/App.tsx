import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { Logos } from "@/components/Logos"
import { Features } from "@/components/Features"
import { Showcase } from "@/components/Showcase"
import { Stats } from "@/components/Stats"
import { Pricing } from "@/components/Pricing"
import { Faq } from "@/components/Faq"
import { Contact } from "@/components/Contact"
import { Footer } from "@/components/Footer"

export default function App() {
  return (
    <div className="min-h-dvh bg-white text-foreground">
      <Nav />
      <main>
        <Hero />
        <Logos />
        <Features />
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
