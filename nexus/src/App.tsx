import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { Solutions } from "./components/Solutions"
import { Stats } from "./components/Stats"
import { Process } from "./components/Process"
import { Pricing } from "./components/Pricing"
import { Faq } from "./components/Faq"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        <Hero />
        <Solutions />
        <Stats />
        <Process />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
