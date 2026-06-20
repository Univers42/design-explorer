import { Nav } from "@/sections/Nav"
import { Hero } from "@/sections/Hero"
import { Collection } from "@/sections/Collection"
import { Atelier } from "@/sections/Atelier"
import { Journal } from "@/sections/Journal"
import { Membership } from "@/sections/Membership"
import { FaqContact } from "@/sections/FaqContact"
import { Footer } from "@/sections/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-paper text-ink antialiased">
      <Nav />
      <main>
        <Hero />
        <Collection />
        <Atelier />
        <Journal />
        <Membership />
        <FaqContact />
      </main>
      <Footer />
    </div>
  )
}
