import { useEffect, useState } from 'react'
import { ArrowUp, Pause, Play } from 'lucide-react'

function savedChoice() {
  try {
    return localStorage.getItem('motion') === 'off'
  } catch {
    return false // storage can be blocked
  }
}

/** Floating buttons: pause the looping animations, and go back to the top. */
export default function Controls() {
  const [paused, setPaused] = useState(savedChoice)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('motion-off', paused)
    try {
      localStorage.setItem('motion', paused ? 'off' : 'on')
    } catch {
      // the choice then lasts for this visit only
    }
  }, [paused])

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > window.innerHeight)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  const label = paused ? 'Play animations' : 'Pause animations'

  return (
    <div className="controls">
      <button type="button" className="control control-motion" aria-label={label} title={label} onClick={() => setPaused((was) => !was)}>
        {paused ? <Play size={18} aria-hidden /> : <Pause size={18} aria-hidden />}
      </button>
      {scrolled && (
        <a className="control" href="#top" aria-label="Back to top" title="Back to top">
          <ArrowUp size={20} aria-hidden />
        </a>
      )}
    </div>
  )
}
