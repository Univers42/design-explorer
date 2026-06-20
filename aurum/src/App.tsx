import { Navbar } from "@/components/Navbar"
import { Hero } from "@/components/Hero"
import { Stats } from "@/components/Stats"
import { Markets } from "@/components/Markets"
import { Features } from "@/components/Features"
import { Security } from "@/components/Security"
import { Pricing } from "@/components/Pricing"
import { Faq } from "@/components/Faq"
import { Cta } from "@/components/Cta"
import { Footer } from "@/components/Footer"

export default function App() {
  return (
    <div className="min-h-dvh bg-background text-foreground antialiased">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Markets />
        <Features />
        <Security />
        <Pricing />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </div>
  )
}
