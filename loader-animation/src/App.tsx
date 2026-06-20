import { useState } from "react"
import { AnimatePresence } from "motion/react"
import { LoadingScreen } from "./components/LoadingScreen"
import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { Showcase } from "./components/Showcase"
import { Features } from "./components/Features"
import { HowItWorks } from "./components/HowItWorks"
import { Pricing } from "./components/Pricing"
import { Faq } from "./components/Faq"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"

export default function App() {
  const [isLoading, setIsLoading] = useState(true)

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      <div
        style={{
          opacity: isLoading ? 0 : 1,
          transition: "opacity 0.5s ease-out",
        }}
      >
        <Nav />
        <main>
          <Hero />
          <Showcase />
          <Features />
          <HowItWorks />
          <Pricing />
          <Faq />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}
