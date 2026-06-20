import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { Problem } from "./components/Problem"
import { Product } from "./components/Product"
import { Traction } from "./components/Traction"
import { Market } from "./components/Market"
import { Round } from "./components/Round"
import { Faq } from "./components/Faq"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-ink">
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Product />
        <Traction />
        <Market />
        <Round />
        <Faq />
      </main>
      <Footer />
    </div>
  )
}
