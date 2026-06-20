import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { Marquee } from "./components/Marquee"
import { Field } from "./components/Field"
import { Scents } from "./components/Scents"
import { Ritual } from "./components/Ritual"
import { Pricing } from "./components/Pricing"
import { Faq } from "./components/Faq"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-cream text-bark">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Field />
        <Scents />
        <Ritual />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
