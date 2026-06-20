import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { StackStrip } from "@/components/StackStrip"
import { Features } from "@/components/Features"
import { Tracks } from "@/components/Tracks"
import { Showcase } from "@/components/Showcase"
import { Pricing } from "@/components/Pricing"
import { Faq } from "@/components/Faq"
import { Contact } from "@/components/Contact"
import { Footer } from "@/components/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Nav />
      <main>
        <Hero />
        <StackStrip />
        <Features />
        <Tracks />
        <Showcase />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
