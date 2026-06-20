import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { Marquee } from "./components/Marquee"
import { Story } from "./components/Story"
import { Expertise } from "./components/Expertise"
import { Studios } from "./components/Studios"
import { Feedback } from "./components/Feedback"
import { Faq } from "./components/Faq"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-ink text-foreground">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Story />
        <Expertise />
        <Studios />
        <Feedback />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
