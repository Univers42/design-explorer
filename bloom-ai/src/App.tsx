import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { Studio } from "./components/Studio"
import { Features } from "./components/Features"
import { Gallery } from "./components/Gallery"
import { Pricing } from "./components/Pricing"
import { Faq } from "./components/Faq"
import { Cta } from "./components/Cta"
import { Footer } from "./components/Footer"
import { Blobs } from "./components/Blobs"

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Blobs />
      <Nav />
      <main>
        <Hero />
        <Studio />
        <Features />
        <Gallery />
        <Pricing />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </div>
  )
}
