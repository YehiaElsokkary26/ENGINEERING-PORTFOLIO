import { useState } from 'react'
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

export default function Nav() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <nav className="nav" aria-label="Main">
      <a className="nav-logo" href="#top" onClick={close}>
        Yehia<span>.</span>
      </a>
      <button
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
          <a key={id} href={`#${id}`} onClick={close}>
            {text}
          </a>
        ))}
        {__HAS_RESUME__ && (
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" onClick={close}>
            Résumé
          </a>
        )}
        <a className="nav-contact" href="#contact" onClick={close}>
          Contact
        </a>
      </div>
    </nav>
  )
}
