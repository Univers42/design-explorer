import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { Shield } from "./components/Shield"
import { Services } from "./components/Services"
import { Team } from "./components/Team"
import { Membership } from "./components/Membership"
import { Resources } from "./components/Resources"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-surface text-ink">
      <Nav />
      <main>
        <Hero />
        <Shield />
        <Services />
        <Team />
        <Membership />
        <Resources />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
