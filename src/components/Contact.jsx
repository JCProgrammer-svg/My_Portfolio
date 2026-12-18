import { useState } from 'react'
import { LINKEDIN, GITHUB, EMAIL } from '../data/content.js'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    try {
      navigator.clipboard.writeText(EMAIL).then(() => {
        setCopied(true)
        setTimeout(() => setCopied(false), 1500)
      }, () => {})
    } catch (e) {}
  }
  const row = { display: 'inline-flex', alignItems: 'center', minHeight: 44 }
  return (
    <section id="contact" className="card cta reveal" style={{ padding: 28 }}>
      <div style={{ flex: '1 1 280px' }}>
        <div style={{ font: "500 13px 'JetBrains Mono', monospace", color: 'var(--a)' }}>GET IN TOUCH</div>
        <h2 style={{ margin: '8px 0', fontSize: 28, lineHeight: 1.25 }}>
          Let's build something great <span style={{ color: 'var(--a)' }}>together.</span>
        </h2>
        <p style={{ margin: 0, fontSize: 15, color: '#B3BFE3' }}>
          Feel free to reach out for collaborations, opportunities or just a friendly chat.
        </p>
      </div>
      <a className="btn" href={LINKEDIN}>
        Message me on LinkedIn <span aria-hidden="true">→</span>
      </a>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14 }}>
        <a href={'mailto:' + EMAIL} style={row}>{EMAIL}</a>
        <button type="button" className="copybtn" onClick={copy}>{copied ? 'Copied' : 'Copy'}</button>
      </div>
      <div style={{ display: 'flex', gap: 20, fontSize: 14 }}>
        <a href={GITHUB} style={row}>GitHub</a>
      </div>
    </section>
  )
}
