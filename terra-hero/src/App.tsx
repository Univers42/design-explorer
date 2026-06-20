import * as React from "react"
import { Boot } from "./components/Boot"
import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { LogoStrip } from "./components/LogoStrip"
import { Features } from "./components/Features"
import { Showcase } from "./components/Showcase"
import { Pricing } from "./components/Pricing"
import { Faq } from "./components/Faq"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"

export default function App() {
  const [booted, setBooted] = React.useState(false)

  return (
    <div className="scanlines scanbeam relative min-h-screen bg-background text-foreground">
      {!booted && <Boot onDone={() => setBooted(true)} />}
      <div className="crt-flicker">
        <Nav />
        <main>
          <Hero />
          <LogoStrip />
          <Features />
          <Showcase />
          <Pricing />
          <Faq />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  )
}
