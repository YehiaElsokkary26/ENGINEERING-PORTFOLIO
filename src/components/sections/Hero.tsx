import { pictures, profile, stats } from '@/data/content'
import type { Picture } from '@/data/content'
import { Shot } from '@/components/ui'

const { nazamly, classroyale, klaket, tomasulo, folio, clubify, roof } = pictures

// decorative rows of screenshots that drift behind the headline
const ROWS: Picture[][] = [
  [nazamly, classroyale, klaket, folio],
  [tomasulo, roof, clubify, nazamly],
  [klaket, folio, classroyale, tomasulo],
  [clubify, nazamly, classroyale, klaket],
]
const DECK = [nazamly, classroyale, klaket, tomasulo]
const DECK_DELAYS = [0, 9, 6, 3]

export default function Hero() {
  return (
    <>
      <header id="top" className="hero">
        <div className="hero-rows" aria-hidden="true">
          {ROWS.map((row, i) => (
            <div key={i} className={i % 2 ? 'marquee slide-right' : 'marquee slide-left'}>
              {[...row, ...row, ...row, ...row].map((picture, j) => (
                <Shot key={j} picture={{ ...picture, alt: '' }} />
              ))}
            </div>
          ))}
        </div>
        <div className="hero-shade" aria-hidden="true" />

        <div className="wrap hero-body">
          <div className="hero-text">
            <div className="hero-person">
              <img src={profile.photo} alt={profile.name} />
              <div>
                <p className="hero-name">{profile.name}</p>
                <p className="hero-title">{profile.title}</p>
                <p className="hero-open">
                  <span className="pulse" aria-hidden="true" />
                  {profile.availability}
                </p>
              </div>
            </div>
            <h1>
              I build <span>real software.</span>
            </h1>
            <p className="hero-intro">{profile.intro}</p>
            <div className="actions">
              <a className="button button-light" href="#projects">
                See what I've built
              </a>
              {__HAS_RESUME__ ? (
                <a className="button" href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                  Download résumé
                </a>
              ) : (
                <a className="button" href="#contact">
                  Get in touch
                </a>
              )}
            </div>
          </div>

          <div className="deck" aria-hidden="true">
            {DECK.map((picture, i) => (
              <div key={picture.src} className="deck-card" style={{ animationDelay: `-${DECK_DELAYS[i]}s` }}>
                <Shot picture={picture} />
              </div>
            ))}
          </div>
        </div>
      </header>

      <div className="stats">
        {stats.map((stat) => (
          <div key={stat.label}>
            <p className="stat-value">{stat.value}</p>
            <p>{stat.label}</p>
          </div>
        ))}
      </div>
    </>
  )
}
