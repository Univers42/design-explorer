import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { About } from "./components/About"
import { Collections } from "./components/Collections"
import { Roadmap } from "./components/Roadmap"
import { Faq } from "./components/Faq"
import { AccessForm } from "./components/AccessForm"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Nav />
      <main>
        <Hero />
        <About />
        <Collections />
        <Roadmap />
        <Faq />
        <AccessForm />
      </main>
      <Footer />
    </div>
  )
}
