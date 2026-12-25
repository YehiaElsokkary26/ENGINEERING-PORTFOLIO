/* Drawn artwork for the two projects that have no screenshots. */

const MARBLES = ['#4fe0b5', '#ff8a3d', '#c3a8ff', '#7c93ff']
const HOLES = Array.from({ length: 28 }, (_, i) => {
  const angle = (i / 28) * Math.PI * 2
  return { left: `${50 + 42 * Math.cos(angle)}%`, top: `${50 + 42 * Math.sin(angle)}%` }
})

export function JackarooArt() {
  return (
    <div className="art art-jackaroo" role="img" aria-label="Illustration of a Jackaroo board with four marbles">
      <div className="board">
        {HOLES.map((hole, i) => (
          <span key={i} className="hole" style={hole} />
        ))}
        {MARBLES.map((color, i) => (
          <div key={color} className="orbit" style={{ animationDelay: `-${i * 3}s` }}>
            <span style={{ background: color }} />
          </div>
        ))}
        <div className="cards">
          {['A♠', 'K♥', '7♦'].map((card, i) => (
            <span key={card} className="bob" style={{ animationDelay: `-${i * 0.6}s` }}>
              {card}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export function HrArt() {
  return (
    <div className="art art-hr" role="img" aria-label="Illustration of eight linked database tables">
      {Array.from({ length: 8 }, (_, i) => (
        <div key={i} className="table glow" style={{ animationDelay: `${i * 0.35}s` }}>
          <span />
          <span />
          <span />
          <span />
        </div>
      ))}
    </div>
  )
}
