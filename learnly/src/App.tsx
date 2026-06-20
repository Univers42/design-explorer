import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { Marquee } from "@/components/Marquee"
import { Story } from "@/components/Story"
import { Chapters } from "@/components/Chapters"
import { Readers } from "@/components/Readers"
import { Pricing } from "@/components/Pricing"
import { Faq } from "@/components/Faq"
import { StartStory } from "@/components/StartStory"
import { Footer } from "@/components/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Story />
        <Chapters />
        <Readers />
        <Pricing />
        <Faq />
        <StartStory />
      </main>
      <Footer />
    </div>
  )
}
