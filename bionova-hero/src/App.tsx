import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"
import {
  ValueProp,
  Offerings,
  Stats,
  Pricing,
  Faq,
} from "./components/Sections"

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        <Hero />
        <ValueProp />
        <Offerings />
        <Stats />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
