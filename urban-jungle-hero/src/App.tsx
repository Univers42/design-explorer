import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { ScrollVideo } from "@/components/ScrollVideo"
import { Contact } from "@/components/Contact"
import { Footer } from "@/components/Footer"
import {
  Faq,
  Manifesto,
  Marquee,
  Plans,
  Projects,
  Vitals,
} from "@/components/Sections"

const HLS_SRC =
  "https://stream.mux.com/43NlHXsaMrmyzWamMk87m01fNyxSTekAD669BBAPBNm00.m3u8"

export default function App() {
  return (
    <div id="top" className="relative min-h-screen bg-black text-fg">
      {/* LAYER 1 — scroll-scrubbed video background (fixed, z-0) */}
      <ScrollVideo src={HLS_SRC} />

      {/* LAYER 2 — hero text overlay (fixed, z-10) */}
      <Hero />

      <Nav />

      {/* LAYER 3 — the journey scrolls over the video (relative, z-20).
          First 100vh is empty so the fixed hero reads alone, then the
          content rises on a true-black OLED canvas. */}
      <main className="relative z-20">
        {/* spacer giving the hero its own viewport */}
        <div className="h-screen" aria-hidden="true" />

        <div className="relative bg-black">
          <Marquee />
          <Manifesto />
          <Projects />
          <Vitals />
          <Plans />
          <Faq />
          <Contact />
          <Footer />
        </div>
      </main>
    </div>
  )
}
