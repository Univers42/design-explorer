import Nav from "@/components/sections/Nav"
import Hero from "@/components/sections/Hero"
import Rooms from "@/components/sections/Rooms"
import Insights from "@/components/sections/Insights"
import Pricing from "@/components/sections/Pricing"
import Faq from "@/components/sections/Faq"
import Contact from "@/components/sections/Contact"
import Footer from "@/components/sections/Footer"

export default function App() {
  return (
    <div className="snap-y min-h-screen">
      <Nav />
      <main id="overview">
        <Hero />
        <Rooms />
        <Insights />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
