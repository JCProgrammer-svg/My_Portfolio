import { PROJECTS } from '../data/content.js'
import VideoPlayer from './VideoPlayer.jsx'

function Body({ p }) {
  return (
    <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 14, justifyContent: p.reverse ? 'center' : undefined }}>
      <h3 style={{ margin: 0, fontSize: 24 }}>{p.title}</h3>
      <p style={{ margin: 0, maxWidth: p.last ? 760 : undefined, fontSize: 15, color: '#CBD5F2' }}>{p.text}</p>
      <ul style={{ margin: 0, paddingLeft: 18, fontSize: 14, color: '#B3BFE3' }}>
        {p.bullets.map((b) => <li key={b}>{b}</li>)}
      </ul>
      <span style={{ font: "400 12px 'JetBrains Mono', monospace", color: '#A0AED8' }}>{p.tags}</span>
      <a className="btn" href={p.repo} style={{ alignSelf: 'flex-start' }}>
        View code on GitHub <span aria-hidden="true">→</span>
      </a>
    </div>
  )
}

function Media({ p }) {
  if (p.media === 'video') {
    return (
      <div style={{ background: '#000', display: 'flex', alignItems: 'center' }}>
        <VideoPlayer />
      </div>
    )
  }
  if (p.reverse) {
    return (
      <div className="fimg" style={{ background: '#0A1235', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <img src={p.image} alt={p.alt} style={{ display: 'block', width: '100%', height: 440, objectFit: 'contain' }} />
      </div>
    )
  }
  return (
    <div style={{ background: p.imageBg, display: 'flex', alignItems: 'center' }}>
      <img src={p.image} alt={p.alt} style={{ display: 'block', width: '100%', height: 'auto', aspectRatio: '1280 / 560' }} />
    </div>
  )
}

export default function Projects() {
  return (
    <section id="project" aria-labelledby="h-project">
      <h2 id="h-project" className="sh">Projects</h2>
      <div className="deck">
        {PROJECTS.map((p, i) => (
          <div key={p.id} className={['card feature', p.reverse && 'rev', 'dk', p.last && 'last'].filter(Boolean).join(' ')} style={{ '--i': i }}>
            {p.reverse ? (
              <>
                <Body p={p} />
                <Media p={p} />
              </>
            ) : (
              <>
                <Media p={p} />
                <Body p={p} />
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
