import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { Stats } from "./components/Stats"
import { Work } from "./components/Work"
import { Services } from "./components/Services"
import { Process } from "./components/Process"
import { Pricing } from "./components/Pricing"
import { Faq } from "./components/Faq"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-white text-black antialiased">
      <Nav />
      <main>
        <Hero />
        <Stats />
        <Work />
        <Services />
        <Process />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
