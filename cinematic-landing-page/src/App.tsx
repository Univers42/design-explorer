import Nav from "./components/Nav"
import Hero from "./components/Hero"
import ReelStrip from "./components/ReelStrip"
import Capabilities from "./components/Capabilities"
import Process from "./components/Process"
import Pricing from "./components/Pricing"
import Faq from "./components/Faq"
import Contact from "./components/Contact"
import Footer from "./components/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-black text-foreground antialiased">
      <Nav />
      <main>
        <Hero />
        <ReelStrip />
        <Capabilities />
        <Process />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
