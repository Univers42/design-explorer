import { SpatialBackground } from "./components/SpatialBackground"
import { Navbar } from "./components/Navbar"
import { Hero } from "./components/Hero"
import { Features } from "./components/Features"
import { Pricing } from "./components/Pricing"
import { Faq } from "./components/Faq"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div id="top" className="relative min-h-screen w-full overflow-x-hidden">
      <SpatialBackground src="/nova-bg.mp4" />
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Pricing />
        <Faq />
      </main>
      <Footer />
    </div>
  )
}
