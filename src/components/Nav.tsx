import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'

const LINKS = [
  ['projects', 'Projects'],
  ['skills', 'Skills'],
  ['education', 'Education'],
  ['internships', 'Internships'],
  ['work', 'Work'],
  ['events', 'Events'],
  ['me', 'About'],
]

/** The id of the section currently under the navigation bar. */
function useActiveSection() {
  const [active, setActive] = useState('')

  useEffect(() => {
    const update = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      let current = ''
      for (const [id] of LINKS) {
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top <= 160) current = id
      }
      setActive(atEnd ? 'contact' : current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return active
}

export default function Nav() {
  const [open, setOpen] = useState(false)
  const nav = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const active = useActiveSection()
  const close = () => setOpen(false)
  const current = (id: string) => (active === id ? 'true' : undefined)

  // the phone menu also closes on Escape or a tap outside it
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggle.current?.focus()
    }
    const onPointer = (event: PointerEvent) => {
      if (!nav.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [open])

  return (
    <nav ref={nav} className="nav" aria-label="Main">
      <a className="nav-logo" href="#top" onClick={close}>
        Yehia<span>.</span>
      </a>
      <button
        ref={toggle}
        type="button"
        className="nav-toggle"
        aria-expanded={open}
        aria-controls="nav-links"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen((was) => !was)}
      >
        {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
      </button>
      <div id="nav-links" className={open ? 'nav-links open' : 'nav-links'}>
        {LINKS.map(([id, text]) => (
          <a key={id} href={`#${id}`} aria-current={current(id)} onClick={close}>
            {text}
          </a>
        ))}
        {__HAS_RESUME__ && (
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" onClick={close}>
            Résumé<span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
        <a className="nav-contact" href="#contact" aria-current={current('contact')} onClick={close}>
          Contact
        </a>
      </div>
    </nav>
  )
}
