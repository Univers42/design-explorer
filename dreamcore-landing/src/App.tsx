import DreamBackground from "@/sections/DreamBackground"
import Nav from "@/sections/Nav"
import Hero from "@/sections/Hero"
import Realms from "@/sections/Realms"
import Features from "@/sections/Features"
import Gateway from "@/sections/Gateway"
import Pricing from "@/sections/Pricing"
import Faq from "@/sections/Faq"
import Footer from "@/sections/Footer"

export default function App() {
  return (
    <div className="relative min-h-screen text-foreground">
      <DreamBackground />
      <Nav />
      <main>
        <Hero />
        <Realms />
        <Features />
        <Gateway />
        <Pricing />
        <Faq />
      </main>
      <Footer />
    </div>
  )
}
