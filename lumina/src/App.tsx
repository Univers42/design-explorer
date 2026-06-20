import { VideoBg } from "./components/VideoBg"
import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { TrustedBy } from "./components/TrustedBy"
import { Features } from "./components/Features"
import { Showcase } from "./components/Showcase"
import { Pricing } from "./components/Pricing"
import { Faq } from "./components/Faq"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <main className="relative flex min-h-[115vh] w-full flex-col items-center overflow-x-hidden font-sans selection:bg-white/20 selection:text-white">
      <VideoBg />
      <Nav />

      <div className="relative z-10 w-full">
        <Hero />
        <TrustedBy />
        <Features />
        <Showcase />
        <Pricing />
        <Faq />
        <Contact />
        <Footer />
      </div>
    </main>
  )
}
