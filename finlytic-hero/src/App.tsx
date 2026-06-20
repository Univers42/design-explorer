import { Nav } from "@/components/sections/Nav"
import { Hero } from "@/components/sections/Hero"
import { Treatise } from "@/components/sections/Treatise"
import { Faculties } from "@/components/sections/Faculties"
import { Testaments } from "@/components/sections/Testaments"
import { Tuition } from "@/components/sections/Tuition"
import { Faq } from "@/components/sections/Faq"
import { Correspond } from "@/components/sections/Correspond"
import { Footer } from "@/components/sections/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <Nav />
      <main>
        <Hero />
        <Treatise />
        <Faculties />
        <Testaments />
        <Tuition />
        <Faq />
        <Correspond />
      </main>
      <Footer />
    </div>
  )
}
