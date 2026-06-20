import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { Stats } from "./components/Stats"
import { Features } from "./components/Features"
import { Workflow } from "./components/Workflow"
import { Pricing } from "./components/Pricing"
import { Faq } from "./components/Faq"
import { Signup } from "./components/Signup"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="min-h-screen text-ink">
      <Nav />
      <main>
        <Hero />
        <Stats />
        <Features />
        <Workflow />
        <Pricing />
        <Faq />
        <Signup />
      </main>
      <Footer />
    </div>
  )
}
