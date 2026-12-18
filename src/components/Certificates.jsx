import { useState } from 'react'
import { CERTS } from '../data/content.js'

export default function Certificates() {
  const [open, setOpen] = useState(CERTS[0].id)
  return (
    <section id="certificates" className="reveal" aria-labelledby="h-certificates">
      <h2 id="h-certificates" className="sh">Certificates</h2>
      <div className="cwrap">
        <div className="wall" role="group" aria-label="Certificates">
          {CERTS.map((c) => (
            <button
              key={c.id}
              type="button"
              className={'badge' + (open === c.id ? ' on' : '')}
              aria-expanded={open === c.id}
              aria-controls={'cp' + c.id}
              onClick={() => setOpen(c.id)}
            >
              <svg aria-hidden="true" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="9" r="6" />
                <path d="M9 14.5 8 21l4-2 4 2-1-6.5" />
              </svg>
              <b>{c.short}</b>
              <i>{c.sub}</i>
            </button>
          ))}
        </div>
        <div className="panels">
          {CERTS.map((c) => (
            <div key={c.id} className="card cpanel" id={'cp' + c.id} hidden={open !== c.id}>
              <h3 style={{ margin: 0, fontSize: 20 }}>{c.title}</h3>
              <p style={{ margin: '6px 0 0', fontSize: 14, color: '#B3BFE3' }}>{c.issuer}</p>
              <p style={{ margin: '12px 0 0', maxWidth: 620, fontSize: 15, lineHeight: 1.6, color: '#CBD5F2' }}>{c.text}</p>
              {c.link && (
                <a className="tt" href={c.link.href} style={{ margin: '6px 0 0 -8px', color: 'var(--a)', fontSize: 14 }}>
                  {c.link.label}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
