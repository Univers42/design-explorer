import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { Marquee } from "@/components/Marquee"
import { Features } from "@/components/Features"
import { Worlds } from "@/components/Worlds"
import { Fares } from "@/components/Fares"
import { Faq } from "@/components/Faq"
import { Launch } from "@/components/Launch"
import { Footer } from "@/components/Footer"

export default function App() {
  return (
    <div className="grain relative min-h-screen bg-cream text-bark">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Worlds />
        <Features />
        <Fares />
        <Faq />
        <Launch />
      </main>
      <Footer />
    </div>
  )
}
