import Navbar from "@/app/[locale]/components/Navbar"
import Hero from "@/app/[locale]/components/Hero"
import About from "@/app/[locale]/components/About"
import Skills from "@/app/[locale]/components/Skills"

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Skills />
    </main>
  )
}
