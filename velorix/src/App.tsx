import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { Ticker } from "./components/Ticker"
import { Thesis } from "./components/Thesis"
import { Sectors } from "./components/Sectors"
import { TrackRecord } from "./components/TrackRecord"
import { Process } from "./components/Process"
import { Funds } from "./components/Funds"
import { Faq } from "./components/Faq"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <Thesis />
        <Sectors />
        <TrackRecord />
        <Process />
        <Funds />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
