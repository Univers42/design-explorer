import { NavBar } from "@/components/NavBar"
import { FilmAtmosphere } from "@/components/FilmAtmosphere"
import { Hero } from "@/sections/Hero"
import { Features } from "@/sections/Features"
import { Showcase } from "@/sections/Showcase"
import { Pricing } from "@/sections/Pricing"
import { Faq } from "@/sections/Faq"
import { Contact } from "@/sections/Contact"
import { Footer } from "@/sections/Footer"

export default function App() {
  return (
    <div className="relative min-h-dvh bg-cream">
      <FilmAtmosphere />
      <NavBar />
      <main className="relative z-10">
        <Hero />
        <Features />
        <Showcase />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
