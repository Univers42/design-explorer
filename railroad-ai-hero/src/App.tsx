import { Navbar } from "./components/Navbar"
import { Hero } from "./components/Hero"
import { Features } from "./components/Features"
import { Configure } from "./components/Configure"
import { FAQ } from "./components/FAQ"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Configure />
        <FAQ />
      </main>
      <Footer />
    </div>
  )
}
