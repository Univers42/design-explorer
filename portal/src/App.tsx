import InteractiveCursor from "@/components/InteractiveCursor"
import Nav from "@/components/Nav"
import Hero from "@/components/Hero"
import Features from "@/components/Features"
import Showcase from "@/components/Showcase"
import Pricing from "@/components/Pricing"
import FaqContact from "@/components/FaqContact"
import Footer from "@/components/Footer"

export default function App() {
  return (
    <>
      <InteractiveCursor />
      <Nav />
      <main>
        <Hero />
        <Features />
        <Showcase />
        <Pricing />
        <FaqContact />
      </main>
      <Footer />
    </>
  )
}
