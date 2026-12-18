const label = { margin: 0, fontSize: 12, fontWeight: 500, letterSpacing: '.14em', color: '#8E9CCB' }
const mono = { font: "400 13px 'JetBrains Mono', monospace", color: 'var(--a)' }

export default function About() {
  return (
    <section id="about" className="abento">
      <div className="card in d1 lead" style={{ padding: 36, display: 'flex', flexDirection: 'column', gap: 20, position: 'relative', overflow: 'hidden' }}>
        <h2 style={label}>ABOUT ME</h2>
        <p style={{ margin: 0, position: 'relative', fontSize: 30, lineHeight: 1.3, fontWeight: 600, maxWidth: 560 }}>
          I'm Junaid, a Computer Science undergraduate who learns by <span style={{ color: 'var(--a)' }}>exploring and experimenting.</span>
        </p>
        <p style={{ margin: 0, position: 'relative', maxWidth: 560, fontSize: 16, lineHeight: 1.65, color: '#CBD5F2' }}>
          I've been curious about computers since childhood. I aim to be a generalist who connects ideas across fields, for example by bringing mathematical thinking into programming.
        </p>
        <div style={{ marginTop: 'auto', position: 'relative', ...mono }}>&lt;/&gt; Always learning. Open to collaborating.</div>
      </div>
      <div className="side">
        <div className="card in d2" style={{ padding: 22 }}>
          <h3 style={{ ...label, marginBottom: 14 }}>CURRENTLY</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span className="pulse" style={{ flex: 'none', width: 12, height: 12, borderRadius: '50%', background: 'var(--a)' }} />
            Studying Computer Science
          </div>
        </div>
        <div className="card in d3" style={{ padding: 22 }}>
          <h3 style={{ ...label, marginBottom: 14 }}>EDUCATION</h3>
          <p style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>Muhammad Ali Jinnah University</p>
          <p style={{ margin: '6px 0 0', fontSize: 14, color: '#B3BFE3' }}>Bachelor of Engineering, Computer Science</p>
          <p style={{ margin: '10px 0 0', ...mono }}>2024 · Undergraduate</p>
        </div>
        <div className="card in d4" style={{ padding: 22 }}>
          <h3 style={{ ...label, marginBottom: 14 }}>WEBSITES BUILT</h3>
          <p style={{ margin: 0, fontSize: 44, lineHeight: 1, fontWeight: 700, color: 'var(--a)' }}>~500</p>
          <p style={{ margin: '8px 0 0', fontSize: 14, color: '#B3BFE3' }}>WordPress websites designed at Orovations, a London-based company</p>
        </div>
      </div>
    </section>
  )
}
