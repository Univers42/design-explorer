import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { Studio } from "@/components/Studio"
import { Approach } from "@/components/Approach"
import { Projects } from "@/components/Projects"
import { VideoBreak } from "@/components/VideoBreak"
import { Engagements } from "@/components/Engagements"
import { Faq } from "@/components/Faq"
import { Contact } from "@/components/Contact"
import { Footer } from "@/components/Footer"

export default function App() {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <Nav />
      <main>
        <Hero />
        <Studio />
        <Approach />
        <Projects />
        <VideoBreak />
        <Engagements />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
