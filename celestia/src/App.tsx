import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { Ticker } from "@/components/Ticker"
import { Mission } from "@/components/Mission"
import { Systems } from "@/components/Systems"
import { Fleet } from "@/components/Fleet"
import { Plans } from "@/components/Plans"
import { Faq } from "@/components/Faq"
import { Comms } from "@/components/Comms"
import { Footer } from "@/components/Footer"

export default function App() {
  return (
    <div className="relative min-h-screen">
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <Mission />
        <Systems />
        <Fleet />
        <Plans />
        <Faq />
        <Comms />
      </main>
      <Footer />
    </div>
  )
}
