import { events, involvement, outOfFrame, summitBanner } from '@/data/content'
import { Block, Chips, Photo, Section } from '@/components/ui'

export default function Events() {
  return (
    <Section
      id="events"
      number="06 · EVENTS AND LEADERSHIP"
      title="Events and leadership"
      intro="Teams I led, societies I joined and events I helped run."
      color="#4fe0b5"
    >
      <article className={outOfFrame.photos.length ? 'screening has-photos rise' : 'screening rise'}>
        <div className="feature-text">
          <p className="label">{outOfFrame.label}</p>
          <h3>{outOfFrame.title}</h3>
          <p className="lead">{outOfFrame.summary}</p>
          <Block title="What we handled">{outOfFrame.handled}</Block>
          <Chips items={outOfFrame.tags} />
        </div>
        {outOfFrame.photos.length > 0 && (
          <div className="screening-photos">
            {outOfFrame.photos.map((photo) => (
              <Photo key={photo.src} picture={photo} />
            ))}
          </div>
        )}
      </article>

      <figure className="banner rise">
        <Photo picture={summitBanner.picture} />
        <figcaption>{summitBanner.caption}</figcaption>
      </figure>

      <div className="event-grid">
        {events.map((event) => (
          <article key={event.title} className="event lift rise">
            {event.photo && (
              <div className="event-photo">
                <Photo picture={event.photo} />
              </div>
            )}
            <div className="event-text">
              <p className="label">{event.meta}</p>
              <h3>{event.title}</h3>
              <p>{event.text}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="grid-2 grid-tight">
        {involvement.map(({ title, rows }) => (
          <div key={title} className="list lift rise">
            <h3>{title}</h3>
            {rows.map(([name, detail]) => (
              <div key={name}>
                <p>{name}</p>
                <p>{detail}</p>
              </div>
            ))}
          </div>
        ))}
      </div>
    </Section>
  )
}
