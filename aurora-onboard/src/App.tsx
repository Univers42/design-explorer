import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { Marquee } from "./components/Marquee"
import { Features } from "./components/Features"
import { Phases } from "./components/Phases"
import { Pricing } from "./components/Pricing"
import { Faq } from "./components/Faq"
import { SignUp } from "./components/SignUp"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Features />
        <Phases />
        <Pricing />
        <Faq />
        <SignUp />
      </main>
      <Footer />
    </div>
  )
}
