import { Nav } from "./components/Nav"
import { ScrollProgress } from "./components/ScrollProgress"
import { Hero } from "./components/Hero"
import { LogoStrip } from "./components/LogoStrip"
import { Features } from "./components/Features"
import { Showcase } from "./components/Showcase"
import { Story } from "./components/Story"
import { Pricing } from "./components/Pricing"
import { Faq } from "./components/Faq"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-[#070a12] text-white">
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <LogoStrip />
        <Features />
        <Showcase />
        <Story />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
