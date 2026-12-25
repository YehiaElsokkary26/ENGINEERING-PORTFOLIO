import { profile } from '@/data/content'

export default function Contact() {
  return (
    <footer id="contact" className="contact">
      <h2>Let's work together.</h2>
      <p>Looking for engineering internships and junior roles.</p>
      <div className="actions">
        <a className="button button-blue" href={`mailto:${profile.email}`}>
          Email me
        </a>
        {[
          ['GitHub', profile.github],
          ['LinkedIn', profile.linkedin],
          ['Instagram', profile.instagram],
        ].map(([text, href]) => (
          <a key={text} className="button" href={href} target="_blank" rel="noopener noreferrer">
            {text}
          </a>
        ))}
      </div>
      <p className="muted">
        {profile.email} · © {new Date().getFullYear()} {profile.name}
      </p>
    </footer>
  )
}
