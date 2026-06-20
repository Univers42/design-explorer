import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { Marquee } from "@/components/Marquee"
import { Studio } from "@/components/Studio"
import { Services } from "@/components/Services"
import { Work } from "@/components/Work"
import { Process } from "@/components/Process"
import { Pricing } from "@/components/Pricing"
import { Faq } from "@/components/Faq"
import { Contact } from "@/components/Contact"
import { Footer } from "@/components/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-paper text-ink antialiased">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Studio />
        <Services />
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
