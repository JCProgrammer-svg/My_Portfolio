import { WORK } from '../data/content.js'

const ART = {
  arc: (
    <svg className="art" aria-hidden="true" width="100%" height="150" viewBox="0 0 360 150" preserveAspectRatio="xMidYMid slice" fill="none">
      <circle cx="150" cy="230" r="200" fill="#0F1838" />
      <path d="M0 100C60 20 190-5 290 150" style={{ stroke: 'var(--a)' }} strokeWidth="3" />
      <path d="M0 108C60 34 180 12 270 150" stroke="#F4F4F5" strokeOpacity=".3" />
    </svg>
  ),
  layers: (
    <svg className="art" aria-hidden="true" width="100%" height="150" viewBox="0 0 360 150" preserveAspectRatio="xMidYMid slice" fill="none">
      <path d="M180 62l80 38-80 38-80-38z" fill="#18234F" stroke="#3A4D92" />
      <path d="M180 38l70 33-70 33-70-33z" style={{ fill: 'var(--a)', stroke: 'var(--a)' }} fillOpacity=".3" />
      <path d="M180 14l60 29-60 29-60-29z" style={{ fill: 'var(--a)' }} fillOpacity=".75" />
    </svg>
  ),
  waves: (
    <svg className="art" aria-hidden="true" width="100%" height="150" viewBox="0 0 360 150" preserveAspectRatio="xMidYMid slice" fill="none" style={{ stroke: 'var(--a)' }}>
      <path d="M0 120C90 120 120 40 200 70S300 40 360 10" />
      <path d="M0 130C90 130 120 60 200 86S300 60 360 32" opacity=".7" />
      <path d="M0 140C90 140 120 82 200 102S300 82 360 56" opacity=".45" />
      <path d="M0 100C90 90 140 130 220 110S300 70 360 80" opacity=".3" />
    </svg>
  ),
}

export default function Work() {
  return (
    <section id="work" className="reveal" aria-labelledby="h-work">
      <h2 id="h-work" className="sh">What I do</h2>
      <div className="three">
        {WORK.map((w) => (
          <div className="card" key={w.title} style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <div style={{ height: 150, overflow: 'hidden', background: '#0A1235' }}>{ART[w.art]}</div>
            <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <h3 style={{ margin: 0, fontSize: 19 }}>{w.title}</h3>
              <p style={{ margin: 0, minHeight: 48, fontSize: 15, color: '#B3BFE3' }}>{w.text}</p>
              <span style={{ font: "400 12px 'JetBrains Mono', monospace", color: '#A0AED8' }}>{w.tags}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
