import { VideoBg } from "./components/VideoBg"
import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { Stats } from "./components/Stats"
import { Features } from "./components/Features"
import { Showcase } from "./components/Showcase"
import { Pricing } from "./components/Pricing"
import { Faq } from "./components/Faq"
import { Cta } from "./components/Cta"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* root SVG noise filter (per spec) — used by shiny chrome text */}
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <filter id="c3-noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.35 0" />
          <feComposite in2="SourceGraphic" operator="in" result="noise" />
          <feBlend in="SourceGraphic" in2="noise" mode="multiply" />
        </filter>
      </svg>

      <VideoBg />

      <div className="relative z-10">
        <Nav />
        <main>
          <Hero />
          <Stats />
          <Features />
          <Showcase />
          <Pricing />
          <Faq />
          <Cta />
        </main>
        <Footer />
      </div>
    </div>
  )
}
