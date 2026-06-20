import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { Services } from "@/components/Services"
import { Stats } from "@/components/Stats"
import { Work } from "@/components/Work"
import { Process } from "@/components/Process"
import { Pricing } from "@/components/Pricing"
import { Faq } from "@/components/Faq"
import { Contact } from "@/components/Contact"
import { Footer } from "@/components/Footer"

export default function App() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        <Hero />
        <Services />
        <Stats />
        <Work />
        <Process />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
