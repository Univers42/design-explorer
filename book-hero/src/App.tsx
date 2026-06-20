import { GlassBackdrop } from "@/components/GlassBackdrop"
import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { Features } from "@/components/Features"
import { Excerpt } from "@/components/Excerpt"
import { Praise } from "@/components/Praise"
import { Editions } from "@/components/Editions"
import { Preorder } from "@/components/Preorder"
import { Faq } from "@/components/Faq"
import { Footer } from "@/components/Footer"

export default function App() {
  return (
    <div className="relative min-h-screen">
      <GlassBackdrop />
      <Nav />
      <main>
        <Hero />
        <Features />
        <Excerpt />
        <Praise />
        <Editions />
        <Preorder />
        <Faq />
      </main>
      <Footer />
    </div>
  )
}
