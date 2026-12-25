import { useEffect } from 'react'
import Backdrop from '@/components/Backdrop'
import Nav from '@/components/Nav'
import Controls from '@/components/Controls'
import Hero from '@/components/sections/Hero'
import Projects from '@/components/sections/Projects'
import Skills from '@/components/sections/Skills'
import Education from '@/components/sections/Education'
import Internships from '@/components/sections/Internships'
import Work from '@/components/sections/Work'
import Events from '@/components/sections/Events'
import About from '@/components/sections/About'
import Contact from '@/components/sections/Contact'

export default function Home() {
  // a shared link such as /#events arrives before the section exists
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Backdrop />
      <Nav />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Projects />
        <Skills />
        <Education />
        <Internships />
        <Work />
        <Events />
        <About />
      </main>
      <Contact />
      <Controls />
    </>
  )
}
