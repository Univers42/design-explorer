import { ProgressBar } from "@/components/ProgressBar"
import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { Marquee } from "@/components/Marquee"
import { Chapters } from "@/components/Chapters"
import { About } from "@/components/About"
import { Stats } from "@/components/Stats"
import { Journal } from "@/components/Journal"
import { Faq } from "@/components/Faq"
import { Contact } from "@/components/Contact"
import { Footer } from "@/components/Footer"

export default function App() {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <ProgressBar />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Chapters />
        <About />
        <Stats />
        <Journal />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
