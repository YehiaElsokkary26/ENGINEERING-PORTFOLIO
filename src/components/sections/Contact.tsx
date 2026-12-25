import { useState } from 'react'
import { profile } from '@/data/content'
import { ExternalLink } from '@/components/ui'

const COPY_LABEL = { idle: 'Copy email', copied: 'Copied ✓', failed: "Couldn't copy, it's below" }

export default function Contact() {
  const [status, setStatus] = useState<keyof typeof COPY_LABEL>('idle')

  // for computers with no mail app, where "Email me" does nothing
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
    setTimeout(() => setStatus('idle'), 2500)
  }

  return (
    <footer id="contact" className="contact">
      <h2>Let's work together.</h2>
      <p>Looking for engineering internships and junior roles.</p>
      <div className="actions">
        <a className="button button-blue" href={`mailto:${profile.email}`}>
          Email me
        </a>
        <button type="button" className="button" onClick={copy}>
          <span aria-live="polite">{COPY_LABEL[status]}</span>
        </button>
        {[
          ['GitHub', profile.github],
          ['LinkedIn', profile.linkedin],
          ['Instagram', profile.instagram],
        ].map(([text, href]) => (
          <ExternalLink key={text} className="button" href={href}>
            {text}
          </ExternalLink>
        ))}
      </div>
      <p className="muted">
        {profile.email} · © {new Date().getFullYear()} {profile.name}
      </p>
    </footer>
  )
}
