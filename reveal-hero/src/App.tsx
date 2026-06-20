import Nav from "./components/Nav"
import Hero from "./components/Hero"
import Features from "./components/Features"
import Stories from "./components/Stories"
import Science from "./components/Science"
import Plans from "./components/Plans"
import Faq from "./components/Faq"
import Contact from "./components/Contact"
import Footer from "./components/Footer"

export default function App() {
  return (
    <div className="min-h-screen font-body text-clay-ink">
      <Nav />
      <main>
        <Hero />
        <Features />
        <Stories />
        <Science />
        <Plans />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
