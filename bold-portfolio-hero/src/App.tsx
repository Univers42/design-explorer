import { LiquidBlobs } from "@/components/LiquidBlobs"
import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { Services } from "@/components/Services"
import { Projects } from "@/components/Projects"
import { About } from "@/components/About"
import { Faq } from "@/components/Faq"
import { Contact } from "@/components/Contact"
import { Footer } from "@/components/Footer"

export default function App() {
  return (
    <div className="relative min-h-screen">
      <LiquidBlobs />
      <Nav />
      <main>
        <Hero />
        <Services />
        <Projects />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
