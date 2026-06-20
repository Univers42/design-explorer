import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { Marquee } from "./components/Marquee"
import { Features } from "./components/Features"
import { HowItWorks } from "./components/HowItWorks"
import { Pricing } from "./components/Pricing"
import { Faq } from "./components/Faq"
import { BookForm } from "./components/BookForm"
import { ParallaxFooter } from "./components/ParallaxFooter"

export default function App() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Features />
        <HowItWorks />
        <Pricing />
        <Faq />
        <BookForm />
      </main>
      <ParallaxFooter />
    </div>
  )
}
