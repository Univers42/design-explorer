import { Navbar } from "./components/Navbar"
import { Hero } from "./components/Hero"
import { LogoStrip } from "./components/LogoStrip"
import { Features } from "./components/Features"
import { Solutions } from "./components/Solutions"
import { Workflow } from "./components/Workflow"
import { Pricing } from "./components/Pricing"
import { Faq } from "./components/Faq"
import { Cta } from "./components/Cta"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-[#FDFDFD] text-[#141414] antialiased">
      <Navbar />
      <main>
        <Hero />
        <LogoStrip />
        <Features />
        <Solutions />
        <Workflow />
        <Pricing />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </div>
  )
}
