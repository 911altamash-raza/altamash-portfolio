import { useState, useCallback } from 'react'
import { useLenis } from './hooks/useLenis'
import LoadingScreen from './sections/LoadingScreen'
import Navigation from './sections/Navigation'
import CustomCursor from './sections/CustomCursor'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Services from './sections/Services'
import Contact from './sections/Contact'
import Footer from './sections/Footer'

export default function App() {
  const [loaded, setLoaded] = useState(false)
  useLenis()

  const handleLoadComplete = useCallback(() => {
    setLoaded(true)
  }, [])

  return (
    <>
      {!loaded && <LoadingScreen onComplete={handleLoadComplete} />}
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[10000] -translate-y-24 rounded-md bg-white px-4 py-2 font-semibold text-black focus:translate-y-0"
      >
        Skip to content
      </a>
      <CustomCursor />
      <Navigation />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
