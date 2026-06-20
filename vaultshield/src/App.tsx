import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { Ticker } from "./components/Ticker"
import { Features } from "./components/Features"
import { Showcase } from "./components/Showcase"
import { Pricing } from "./components/Pricing"
import { Faq } from "./components/Faq"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-black text-ink">
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <Features />
        <Showcase />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
