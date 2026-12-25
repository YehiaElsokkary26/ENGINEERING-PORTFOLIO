import { courses, schoolResults } from '@/data/content'
import { Section } from '@/components/ui'

export default function Education() {
  return (
    <Section
      id="education"
      tag="EDUCATION"
      title="Where I study"
      intro="Computer engineering in Cairo, after an IGCSE and A-Level school career."
      color="#7c93ff"
    >
      <article className="feature university rise">
        <div className="university-head">
          <div>
            <p className="label">SEP 2023 – JUL 2028 · CAIRO</p>
            <h3>German University in Cairo (GUC)</h3>
            <p className="lead">Bachelor of Engineering, Computer Engineering · 4th year</p>
          </div>
          <div className="gpa">
            <p className="stat-value">2.3</p>
            <p>GPA, German scale (1.0 is best)</p>
          </div>
        </div>
        <p className="muted">
          The degree covers both software and hardware: programming and databases on one side, digital logic,
          circuits and signals on the other. My Jackaroo game comes from the object-oriented programming side of it.
        </p>
        <p className="muted">
          <strong>Coursework:</strong> {courses.join(', ')}.
        </p>
      </article>

      <article className="card school rise">
        <div>
          <p className="label">GRADUATED JUNE 2023 · CAIRO</p>
          <h3>Egypt British International School</h3>
          <p className="muted">High school. Awarded a Pearson Edexcel Certificate of Excellence for outstanding results.</p>
        </div>
        <div className="school-results">
          {schoolResults.map(({ value, label }) => (
            <div key={label}>
              <p className="stat-value">{value}</p>
              <p>{label}</p>
            </div>
          ))}
        </div>
      </article>
    </Section>
  )
}
