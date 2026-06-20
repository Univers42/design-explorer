import { useReveal } from "@/lib/useReveal"
import Nav from "@/components/sections/Nav"
import Hero from "@/components/sections/Hero"
import Benefit from "@/components/sections/Benefit"
import Features from "@/components/sections/Features"
import FeatureStory from "@/components/sections/FeatureStory"
import Plans from "@/components/sections/Plans"
import Letters from "@/components/sections/Letters"
import Footer from "@/components/sections/Footer"

export default function App() {
  useReveal()
  return (
    <div className="min-h-screen bg-paper text-ink antialiased">
      <Nav />
      <main>
        <Hero />
        <Benefit />
        <Features />
        <FeatureStory />
        <Plans />
        <Letters />
      </main>
      <Footer />
    </div>
  )
}
