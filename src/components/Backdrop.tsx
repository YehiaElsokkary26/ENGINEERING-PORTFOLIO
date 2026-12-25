import { hardware, pictures } from '@/data/content'
import { Shot } from '@/components/ui'

const { nazamly, classroyale, klaket, tomasulo, folio, clubify, creativeSite } = pictures

const PROJECTS = [nazamly, tomasulo, classroyale, hardware.car, klaket, clubify, hardware.glove, folio, creativeSite]

// each row starts somewhere else in the list, so neighbours don't line up
const ROWS = [0, 4, 7, 2, 5, 8, 3].map((start) => [...PROJECTS.slice(start), ...PROJECTS.slice(0, start)])

/** Faint rows of project screenshots that drift behind every section. */
export default function Backdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <div className="backdrop-rows">
        {ROWS.map((row, i) => (
          <div key={i} className={i % 2 ? 'marquee slide-right' : 'marquee slide-left'}>
            {/* two identical halves make the loop seamless */}
            {[...row, ...row].map((picture, j) => (
              <Shot key={j} picture={{ ...picture, alt: '' }} />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
