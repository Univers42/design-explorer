import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { Marquee } from "@/components/Marquee"
import { Stats } from "@/components/Stats"
import { Services } from "@/components/Services"
import { Process } from "@/components/Process"
import { Work } from "@/components/Work"
import { Pricing } from "@/components/Pricing"
import { Faq } from "@/components/Faq"
import { Contact } from "@/components/Contact"
import { Footer } from "@/components/Footer"

export default function App() {
  const toContact = () =>
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })

  return (
    <div className="min-h-screen bg-paper text-ink antialiased">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Stats />
        <Services />
        <Work />
        <Process />
        <Pricing onPick={toContact} />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
