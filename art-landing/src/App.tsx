import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { Gallery } from "@/components/Gallery"
import { Drops } from "@/components/Drops"
import { Passes } from "@/components/Passes"
import { Faq } from "@/components/Faq"
import { Join } from "@/components/Join"
import { Footer } from "@/components/Footer"

export default function App() {
  return (
    <div className="font-grotesk text-ink saturate-loud">
      <Nav />
      <main>
        <Hero />
        <Gallery />
        <Drops />
        <Passes />
        <Faq />
        <Join />
      </main>
      <Footer />
    </div>
  )
}
