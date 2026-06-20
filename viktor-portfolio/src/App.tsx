import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { LogoMarquee } from "@/components/LogoMarquee"
import { Features } from "@/components/Features"
import { Process } from "@/components/Process"
import { Engine } from "@/components/Engine"
import { Stats } from "@/components/Stats"
import { Testimonials } from "@/components/Testimonials"
import { Pricing } from "@/components/Pricing"
import { Faq } from "@/components/Faq"
import { BookForm } from "@/components/BookForm"
import { Footer } from "@/components/Footer"

export default function App() {
  return (
    <div className="min-h-dvh">
      <Nav />
      <main>
        <Hero />
        <LogoMarquee />
        <Features />
        <Process />
        <Engine />
        <Stats />
        <Testimonials />
        <Pricing />
        <Faq />
        <BookForm />
      </main>
      <Footer />
    </div>
  )
}
