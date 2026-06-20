import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { Features } from "./components/Features"
import { Reel } from "./components/Reel"
import { Workflow } from "./components/Workflow"
import { Pricing } from "./components/Pricing"
import { Faq } from "./components/Faq"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        <Hero />
        <Features />
        <Reel />
        <Workflow />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
