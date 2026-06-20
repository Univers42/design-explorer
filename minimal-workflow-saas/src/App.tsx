import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Features from "./components/Features"
import Workflow from "./components/Workflow"
import Pricing from "./components/Pricing"
import Faq from "./components/Faq"
import Cta from "./components/Cta"
import Footer from "./components/Footer"

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Workflow />
        <Pricing />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </div>
  )
}
