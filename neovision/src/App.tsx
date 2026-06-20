import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { Vision } from "@/components/Vision"
import { Platform } from "@/components/Platform"
import { Capabilities } from "@/components/Capabilities"
import { Showcase } from "@/components/Showcase"
import { Specs } from "@/components/Specs"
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
        <Vision />
        <Platform />
        <Capabilities />
        <Showcase />
        <Specs />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
