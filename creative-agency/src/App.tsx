import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { Protocol } from "@/components/Protocol"
import { Services } from "@/components/Services"
import { Vaults } from "@/components/Vaults"
import { Faq } from "@/components/Faq"
import { Contact } from "@/components/Contact"
import { Footer } from "@/components/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-void text-white">
      <Nav />
      <main>
        <Hero />
        <Protocol />
        <Services />
        <Vaults />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
