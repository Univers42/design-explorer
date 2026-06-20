import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { Marquee } from "@/components/Marquee"
import { Colors } from "@/components/Colors"
import { Typography } from "@/components/Typography"
import { Buttons } from "@/components/Buttons"
import { Cards } from "@/components/Cards"
import { Components } from "@/components/Components"
import { Join } from "@/components/Join"
import { Footer } from "@/components/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-paper">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Colors />
        <Typography />
        <Buttons />
        <Cards />
        <Components />
        <Join />
      </main>
      <Footer />
    </div>
  )
}
