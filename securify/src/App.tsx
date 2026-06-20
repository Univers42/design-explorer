import { Hero } from "./components/Hero"
import { Features } from "./components/Features"
import { Showcase } from "./components/Showcase"
import { Pricing } from "./components/Pricing"
import { Faq } from "./components/Faq"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Hero />
      <main className="relative">
        {/* subtle tactile backdrop wash for the lower page */}
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(60% 40% at 50% 0%, rgba(135,206,235,0.06), transparent 70%), radial-gradient(50% 40% at 100% 60%, rgba(255,158,205,0.05), transparent 70%)",
          }}
        />
        <Features />
        <Showcase />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
