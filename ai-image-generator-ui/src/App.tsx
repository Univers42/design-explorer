import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { Ticker } from "@/components/Ticker"
import { Systems } from "@/components/Systems"
import { Gallery } from "@/components/Gallery"
import { Plans } from "@/components/Plans"
import { Faq } from "@/components/Faq"
import { Deploy } from "@/components/Deploy"
import { Footer } from "@/components/Footer"

export default function App() {
  return (
    <div className="relative min-h-screen animate-flicker">
      {/* global CRT scanline veil */}
      <div className="pointer-events-none fixed inset-0 z-[100] scanlines opacity-60" aria-hidden />

      <Nav />
      <main>
        <span id="forge" className="block" />
        <Hero />
        <Ticker />
        <Systems />
        <Gallery />
        <Plans />
        <Faq />
        <Deploy />
      </main>
      <Footer />
    </div>
  )
}
