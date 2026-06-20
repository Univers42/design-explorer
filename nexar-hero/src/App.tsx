import { useState } from "react"
import { VideoBg } from "@/components/VideoBg"
import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { Stats } from "@/components/Stats"
import { Workspace } from "@/components/Workspace"
import { Features } from "@/components/Features"
import { Performance } from "@/components/Performance"
import { Pricing } from "@/components/Pricing"
import { Faq } from "@/components/Faq"
import { Contact } from "@/components/Contact"
import { Footer } from "@/components/Footer"

export default function App() {
  const [mode, setMode] = useState<"Solo" | "Crew">("Crew")

  return (
    <>
      <VideoBg />
      <Nav mode={mode} setMode={setMode} />
      <main className="relative">
        <Hero mode={mode} />
        <Stats />
        <Workspace />
        <Features />
        <Performance />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
