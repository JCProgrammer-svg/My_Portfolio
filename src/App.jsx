import { useRef } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Work from './components/Work.jsx'
import Experience from './components/Experience.jsx'
import Certificates from './components/Certificates.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import useMoonScroll from './hooks/useMoonScroll.js'

export default function App() {
  const rootRef = useRef(null)
  const skyRef = useRef(null)
  useMoonScroll(rootRef, skyRef)

  return (
    <div
      className="pf"
      id="top"
      ref={rootRef}
      style={{ '--a': '#8DAEFF', background: '#0A1130', color: '#F4F4F5', fontFamily: 'Inter, system-ui, sans-serif', lineHeight: 1.5, overflow: 'clip' }}
    >
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <Hero ref={skyRef} />
      <div className="cover">
        <main id="main" className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: 112, paddingBottom: 72 }}>
          <About />
          <Skills />
          <Projects />
          <Work />
          <Experience />
          <Certificates />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  )
}
