import { Navbar } from "@/components/Navbar"
import { Hero } from "@/components/sections/Hero"
import { Features } from "@/components/sections/Features"
import { Story } from "@/components/sections/Story"
import { Rates } from "@/components/sections/Rates"
import { Faq } from "@/components/sections/Faq"
import { Contact } from "@/components/sections/Contact"
import { Footer } from "@/components/sections/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Story />
        <Rates />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
