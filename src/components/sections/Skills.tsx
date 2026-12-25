import { skills } from '@/data/content'
import { accent } from '@/components/accent'
import { Chips, Section } from '@/components/ui'

export default function Skills() {
  return (
    <Section
      id="skills"
      number="02 · SKILLS"
      title="What I work with"
      intro="Grouped, so you can find what you need in one look."
      color="#c3a8ff"
    >
      <div className="grid-2 grid-tight">
        {skills.map(({ group, color, items }) => (
          <div key={group} className="card skill lift rise" style={accent(color)}>
            <h3>{group}</h3>
            <Chips items={items} />
          </div>
        ))}
      </div>
    </Section>
  )
}
