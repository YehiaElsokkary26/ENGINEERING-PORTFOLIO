import { klean, pictures, roofMesh } from '@/data/content'
import { Chips, Photo, Section } from '@/components/ui'

export default function Work() {
  return (
    <Section
      id="work"
      number="05 · WORK"
      title="Work"
      intro="A creative space I co-founded and a brand I shoot for."
      color="#ffb27a"
    >
      <article className="roof rise">
        <div className="roof-photo">
          <Photo picture={{ ...pictures.roof, position: 'left bottom', zoom: 1.2 }} />
        </div>
        <div className="feature-text">
          <div className="roof-head">
            <img src={roofMesh.logo} alt="Roof Mesh Ma3roof logo" loading="lazy" />
            <div>
              <p className="label">{roofMesh.label}</p>
              <h3>{roofMesh.title}</h3>
            </div>
          </div>
          <p className="lead">{roofMesh.summary}</p>
          <p className="muted">{roofMesh.text}</p>
          <Chips items={roofMesh.tags} />
          <div className="actions">
            <a className="button button-warm" href={roofMesh.instagram} target="_blank" rel="noopener noreferrer">
              @shoofelroof on Instagram
            </a>
          </div>
        </div>
      </article>

      <article className="brand rise">
        <Photo picture={klean.picture} />
        <div>
          <p className="label">{klean.label}</p>
          <h3>{klean.title}</h3>
          <p className="job-role">{klean.role}</p>
          <p className="muted">{klean.text}</p>
        </div>
      </article>
    </Section>
  )
}
