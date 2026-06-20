import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { Modules } from "./components/Modules"
import { Showcase } from "./components/Showcase"
import { Pricing } from "./components/Pricing"
import { Faq } from "./components/Faq"
import { DemoForm } from "./components/DemoForm"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-putty text-ink antialiased">
      <Nav />
      <main>
        <Hero />
        <Modules />
        <Showcase />
        <Pricing />
        <Faq />
        <DemoForm />
      </main>
      <Footer />
    </div>
  )
}
