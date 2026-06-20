import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { Stats } from "./components/Stats"
import { Prizes } from "./components/Prizes"
import { Categories } from "./components/Categories"
import { Jury } from "./components/Jury"
import { Pricing } from "./components/Pricing"
import { Faq } from "./components/Faq"
import { Entry } from "./components/Entry"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-clay-bg">
      {/* ambient drifting clay blobs behind everything */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <span
          className="absolute -left-32 top-40 h-96 w-96 rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle,#ddd6fe,transparent 70%)", animation: "blob 20s ease-in-out infinite" }}
        />
        <span
          className="absolute right-[-10rem] top-[60rem] h-[28rem] w-[28rem] rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle,#fbcfe8,transparent 70%)", animation: "blob 24s ease-in-out infinite reverse" }}
        />
        <span
          className="absolute left-1/3 top-[120rem] h-96 w-96 rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle,#bae6fd,transparent 70%)", animation: "blob 22s ease-in-out infinite" }}
        />
      </div>

      <Nav />
      <main>
        <Hero />
        <Stats />
        <Prizes />
        <Categories />
        <Jury />
        <Pricing />
        <Faq />
        <Entry />
      </main>
      <Footer />
    </div>
  )
}
