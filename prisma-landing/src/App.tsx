import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { About } from "./components/About"
import { Features } from "./components/Features"
import { Workshops } from "./components/Workshops"
import { Faq } from "./components/Faq"
import { Inquiries } from "./components/Inquiries"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-chaos-yellow text-ink">
      <Nav />
      <main>
        <Hero />
        <About />
        <Features />
        <Workshops />
        <Faq />
        <Inquiries />
      </main>
      <Footer />
    </div>
  )
}
