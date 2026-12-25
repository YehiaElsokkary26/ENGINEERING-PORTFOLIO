import { featured, hardware, projects } from '@/data/content'
import type { Project } from '@/data/content'
import { accent } from '@/components/accent'
import { Block, Chips, ExternalLink, Photo, Section, Shot } from '@/components/ui'
import { HrArt, JackarooArt } from '@/components/Art'

function ProjectCard({ project }: { project: Project }) {
  const { title, when, color, what, didLabel = 'What I did', did, tech, picture, art, link } = project
  return (
    <article className="card project rise" style={accent(color)}>
      {picture && <Shot picture={picture} />}
      {art === 'jackaroo' && <JackarooArt />}
      {art === 'hr' && <HrArt />}
      <div className="project-body">
        <div className="project-head">
          <h3>{title}</h3>
          <span>{when}</span>
        </div>
        <p className="lead">{what}</p>
        <Block title={didLabel}>{did}</Block>
        <Chips items={tech} />
        {link && (
          <ExternalLink className="text-link" href={link.href}>
            {link.label}
            <span className="sr-only"> for {title}</span> →
          </ExternalLink>
        )}
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <Section
      id="projects"
      tag="PROJECTS"
      title="Things I've built"
      intro="Web apps, hardware, a processor simulator, a game and databases, from university work and my own ideas."
      color="#7c93ff"
    >
      <article className="feature feature-main rise">
        <Shot picture={featured.picture} />
        <div className="feature-text">
          <p className="label">{featured.label}</p>
          <h3>{featured.title}</h3>
          <p className="lead">{featured.summary}</p>
          <Block title="The hard part">{featured.hard}</Block>
          <Block title="How I built it">{featured.how}</Block>
          <Chips items={featured.tech} />
          <div className="actions">
            <ExternalLink className="button button-light" href={featured.live}>
              Open the app
            </ExternalLink>
          </div>
        </div>
      </article>

      <article className="feature feature-hardware rise">
        <div className="feature-text">
          <p className="label">{hardware.label}</p>
          <h3>{hardware.title}</h3>
          <p className="lead">{hardware.summary}</p>
          <Block title="How it works">{hardware.how}</Block>
          <Chips items={hardware.tech} />
        </div>
        <div className="hardware-photos">
          <Photo className="bob-slow" picture={hardware.glove} />
          <Photo picture={hardware.car} />
        </div>
      </article>

      <div className="grid-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </Section>
  )
}
