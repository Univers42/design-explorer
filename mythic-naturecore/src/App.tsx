import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { Features } from "@/components/Features"
import { Marquee } from "@/components/Marquee"
import { Rituals } from "@/components/Rituals"
import { Membership } from "@/components/Membership"
import { Faq } from "@/components/Faq"
import { Contact } from "@/components/Contact"
import { Footer } from "@/components/Footer"

export default function App() {
  return (
    <div className="relative">
      <Nav />
      <main>
        <Hero />
        <Features />
        <Marquee />
        <Rituals />
        <Membership />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
