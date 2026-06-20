import Nav from "@/components/Nav"
import Hero from "@/components/Hero"
import Method from "@/components/Method"
import Ritual from "@/components/Ritual"
import Editions from "@/components/Editions"
import Faq from "@/components/Faq"
import Join from "@/components/Join"
import Footer from "@/components/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Nav />
      <main>
        <Hero />
        <Method />
        <Ritual />
        <Editions />
        <Faq />
        <Join />
      </main>
      <Footer />
    </div>
  )
}
