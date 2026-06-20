import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { Features } from "@/components/Features"
import { Pricing } from "@/components/Pricing"
import { About } from "@/components/About"
import { CtaFooter } from "@/components/CtaFooter"

export default function App() {
  return (
    <div className="relative min-h-dvh">
      <Nav />
      <Hero />

      {/* Lower sections sit on the deep cosmic base with soft aurora glows */}
      <div className="relative overflow-hidden">
        <div className="aurora-ribbon aurora-ribbon-2 opacity-25" aria-hidden="true" />
        <div className="aurora-ribbon aurora-ribbon-3 opacity-20" aria-hidden="true" />
        <main className="relative">
          <Features />
          <Pricing />
          <About />
        </main>
        <CtaFooter />
      </div>
    </div>
  )
}
