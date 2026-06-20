import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { Ticker } from "@/components/Ticker"
import { Markets } from "@/components/Markets"
import { Features } from "@/components/Features"
import { Earn } from "@/components/Earn"
import { Stats } from "@/components/Stats"
import { Pricing } from "@/components/Pricing"
import { Faq } from "@/components/Faq"
import { Start } from "@/components/Start"
import { Footer } from "@/components/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-paper">
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <Markets />
        <Features />
        <Earn />
        <Stats />
        <Pricing />
        <Faq />
        <Start />
      </main>
      <Footer />
    </div>
  )
}
