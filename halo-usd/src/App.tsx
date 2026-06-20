import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { Meet } from "@/components/Meet"
import { Features } from "@/components/Features"
import { Rewards } from "@/components/Rewards"
import { Faq } from "@/components/Faq"
import { Join } from "@/components/Join"
import { Footer } from "@/components/Footer"

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Nav />
      <main>
        <Hero />
        <Meet />
        <Features />
        <Rewards />
        <Faq />
        <Join />
      </main>
      <Footer />
    </div>
  )
}
