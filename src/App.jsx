import { useEffect, useState } from 'react'
import CustomCursor from './components/CustomCursor'
import LoadingScreen from './components/LoadingScreen'
import ParticlesBackground from './components/ParticlesBackground'
import ScrollProgressBar from './components/ScrollProgressBar'
import Navbar from './components/Navbar'
import MobileMenu from './components/MobileMenu'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Education from './sections/Education'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Skills from './sections/Skills'
import GitHub from './sections/GitHub'
import Contact from './sections/Contact'

function App() {
  const [loading, setLoading] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    document.body.style.overflow = loading || menuOpen ? 'hidden' : 'auto'
  }, [loading, menuOpen])

  return (
    <>
      <CustomCursor />
      <LoadingScreen hidden={!loading} />
      <ParticlesBackground />
      <ScrollProgressBar />

      <Navbar menuOpen={menuOpen} onToggleMenu={() => setMenuOpen((open) => !open)} />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />

      <main>
        <Hero start={!loading} />
        <About />
        <Education />
        <Experience />
        <Projects />
        <Skills />
        <GitHub />
        <Contact />
      </main>

      <Footer />
    </>
  )
}

export default App
