import { Navbar } from "@/components/Navbar"
import { StarField } from "@/components/StarField"
import { ChapterRail } from "@/components/ChapterRail"
import { Hero } from "@/sections/Hero"
import { Chapters, CHAPTER_META } from "@/sections/Chapters"
import { Fleet } from "@/sections/Fleet"
import { Timeline } from "@/sections/Timeline"
import { Faq } from "@/sections/Faq"
import { ClimaxCta } from "@/sections/ClimaxCta"
import { Footer } from "@/sections/Footer"

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      {/* fixed cinematic deep-space backdrop (parallax star layers) */}
      <StarField />

      <Navbar />
      <ChapterRail chapters={CHAPTER_META} />

      <main>
        <Hero />
        <Chapters />
        <Fleet />
        <Timeline />
        <Faq />
        <ClimaxCta />
      </main>

      <Footer />
    </div>
  )
}
