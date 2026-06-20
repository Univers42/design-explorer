import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { Journal } from "@/components/Journal"
import { Topics } from "@/components/Topics"
import { Process } from "@/components/Process"
import { Newsletter } from "@/components/Newsletter"
import { Faq } from "@/components/Faq"
import { Footer } from "@/components/Footer"

export default function App() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main>
        <Hero />
        <Journal />
        <Topics />
        <Process />
        <Newsletter />
        <Faq />
      </main>
      <Footer />
    </div>
  )
}
