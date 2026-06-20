import { Nav } from "@/components/Nav"
import { Hero } from "@/sections/Hero"
import { Chapters } from "@/sections/Chapters"
import { Setup } from "@/sections/Setup"
import { Epilogue } from "@/sections/Epilogue"
import { Footer } from "@/sections/Footer"

export default function App() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        <Hero />
        <Chapters />
        <Setup />
        <Epilogue />
      </main>
      <Footer />
    </div>
  )
}
