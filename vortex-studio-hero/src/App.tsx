import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { Showcase } from "./components/Showcase"
import { Capabilities } from "./components/Capabilities"
import { Process } from "./components/Process"
import { Testimonial } from "./components/Testimonial"
import { Pricing } from "./components/Pricing"
import { Faq } from "./components/Faq"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Nav />
      <main>
        <Hero />
        <Showcase />
        <Capabilities />
        <Process />
        <Testimonial />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
