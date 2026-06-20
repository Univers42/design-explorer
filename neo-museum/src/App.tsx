import { useState } from "react"
import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { Chapters } from "@/components/Chapters"
import { Marquee } from "@/components/Marquee"
import { Experience } from "@/components/Experience"
import { Passes } from "@/components/Passes"
import { Faq } from "@/components/Faq"
import { Book } from "@/components/Book"
import { Footer } from "@/components/Footer"
import { Trailer } from "@/components/Trailer"

export default function App() {
  const [trailer, setTrailer] = useState(false)

  return (
    <div className="crt-scanlines relative min-h-screen">
      <div className="crt-sweep" aria-hidden />
      <Nav />
      <main>
        <Hero onWatch={() => setTrailer(true)} />
        <Chapters />
        <Marquee />
        <Experience />
        <Passes />
        <Faq />
        <Book />
      </main>
      <Footer />
      <Trailer open={trailer} onClose={() => setTrailer(false)} />
    </div>
  )
}
