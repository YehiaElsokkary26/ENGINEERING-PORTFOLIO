import { internships } from '@/data/content'
import { accent } from '@/components/accent'
import { Chips, Photo, Section } from '@/components/ui'

export default function Internships() {
  return (
    <Section
      id="internships"
      number="04 · INTERNSHIPS"
      title="Internships"
      intro="Telecom, cybersecurity, electronics, media and banking."
      color="#ff9d94"
    >
      <div className="timeline">
        {internships.map((job) => (
          <article key={job.org} className={job.photo ? 'job has-photo rise' : 'job rise'} style={accent(job.color)}>
            <p className="job-when">{job.when}</p>
            <div className="job-mark" style={{ background: job.markColor }} aria-hidden="true">
              {job.mark}
            </div>
            <div className="job-text">
              <h3>{job.org}</h3>
              <p className="job-role">{job.role}</p>
              <p className="muted">{job.text}</p>
              <Chips items={job.tags} />
            </div>
            {job.photo && <Photo className="job-photo" picture={job.photo} />}
          </article>
        ))}
      </div>
    </Section>
  )
}
