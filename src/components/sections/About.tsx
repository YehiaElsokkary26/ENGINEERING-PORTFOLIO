import { profile } from '@/data/content'
import { accent } from '@/components/accent'

export default function About() {
  return (
    <section id="me" className="section about" style={accent('#c3a8ff')}>
      <div className="wrap">
        <img src={profile.aboutPhoto} alt="Yehia at a café table, smiling" loading="lazy" />
        <div>
          <p className="label counted">ABOUT ME</p>
          <h2>Engineer first, and curious about the rest.</h2>
          <p className="lead">
            I like taking an idea from a blank file to something people can open and use. Running events and teams
            taught me the other half: working with people and finishing on time.
          </p>
          <p className="muted">Arabic and English (fluent) · German (A2)</p>
        </div>
      </div>
    </section>
  )
}
