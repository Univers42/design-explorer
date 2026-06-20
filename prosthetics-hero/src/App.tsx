import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { System } from "./components/System"
import { Pipeline } from "./components/Pipeline"
import { Plans } from "./components/Plans"
import { Faq } from "./components/Faq"
import { Fitting } from "./components/Fitting"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main id="console">
        <Hero />
        <System />
        <Pipeline />
        <Plans />
        <Faq />
        <Fitting />
      </main>
      <Footer />
    </div>
  )
}
