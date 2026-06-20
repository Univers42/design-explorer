import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { Marquee } from "./components/Marquee"
import { Studio } from "./components/Studio"
import { Showcase } from "./components/Showcase"
import { Process } from "./components/Process"
import { Pricing } from "./components/Pricing"
import { Journal } from "./components/Journal"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Studio />
        <Showcase />
        <Process />
        <Pricing />
        <Journal />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
