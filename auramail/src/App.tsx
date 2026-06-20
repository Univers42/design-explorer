import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { Marquee } from "./components/Marquee"
import { Features } from "./components/Features"
import { Flow } from "./components/Flow"
import { Pricing } from "./components/Pricing"
import { Faq } from "./components/Faq"
import { Download } from "./components/Download"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="relative min-h-screen">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Features />
        <Flow />
        <Pricing />
        <Marquee reverse />
        <Faq />
        <Download />
      </main>
      <Footer />
    </div>
  )
}
