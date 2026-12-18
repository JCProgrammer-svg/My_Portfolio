import { NAV, LINKEDIN } from '../data/content.js'
import useScrollSpy from '../hooks/useScrollSpy.js'

const HREFS = NAV.map((n) => n.href)

export default function Header() {
  const active = useScrollSpy(HREFS)
  return (
    <header className="top" style={{ borderBottom: '1px solid #18234F' }}>
      <div className="wrap nav">
        <a href="#top" aria-label="JA, Junaid Ashraf, back to top" style={{ fontSize: 28, fontWeight: 700, color: 'var(--a)' }}>
          JA
        </a>
        <nav className="links" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} aria-current={active === n.href ? 'true' : undefined}>
              {n.label}
            </a>
          ))}
        </nav>
        <a
          href={LINKEDIN}
          style={{ display: 'inline-flex', alignItems: 'center', minHeight: 44, padding: '0 20px', border: '1px solid var(--a)', borderRadius: 8, color: 'var(--a)', fontSize: 14, fontWeight: 500 }}
        >
          LinkedIn
        </a>
      </div>
    </header>
  )
}
