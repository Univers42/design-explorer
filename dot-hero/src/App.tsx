import { Navbar } from "@/components/Navbar"
import { Hero } from "@/components/Hero"
import { Features } from "@/components/Features"
import { Philosophy } from "@/components/Philosophy"
import { HowItWorks } from "@/components/HowItWorks"
import { Compare } from "@/components/Compare"
import { Pricing } from "@/components/Pricing"
import { Faq } from "@/components/Faq"
import { Access } from "@/components/Access"
import { Footer } from "@/components/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-[#F3F4ED] text-[#1a1a1a]">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Philosophy />
        <HowItWorks />
        <Compare />
        <Pricing />
        <Faq />
        <Access />
      </main>
      <Footer />
    </div>
  )
}
