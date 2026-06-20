import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { Marquee } from "./components/Marquee"
import { Stats } from "./components/Stats"
import { World } from "./components/World"
import { Powers } from "./components/Powers"
import { Gallery } from "./components/Gallery"
import { Plans } from "./components/Plans"
import { Faq } from "./components/Faq"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="min-h-screen">
      <div className="crt-overlay" aria-hidden />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Stats />
        <World />
        <Powers />
        <Gallery />
        <Plans />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
