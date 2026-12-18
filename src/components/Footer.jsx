export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid #18234F' }}>
      <div className="wrap cta" style={{ paddingTop: 24, paddingBottom: 24, fontSize: 13, color: '#A0AED8' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span style={{ fontSize: 24, fontWeight: 700, color: 'var(--a)' }}>JA</span>
          © 2026 Junaid Ashraf. All rights reserved.
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <a className="tt" href="#about">About</a>
          <a className="tt" href="#experience">Experience</a>
          <a className="tt" href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  )
}
