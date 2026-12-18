import { forwardRef } from 'react'
import stars from '../data/stars.json'

const Hero = forwardRef(function Hero(_, skyRef) {
  return (
    <section className="sky" aria-label="Introduction" ref={skyRef}>
      <div className="sk-night" aria-hidden="true" />
      <div className="sk-dusk" aria-hidden="true" />
      <div className="sk-gold" aria-hidden="true" />
      <svg className="stars" aria-hidden="true" width="100%" height="560" viewBox="0 0 1440 560" preserveAspectRatio="xMidYMid slice">
        {stars.map(([cx, cy, r, cls], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill="#EAF0FF" className={cls || undefined} />
        ))}
      </svg>
      <div className="sunpos" aria-hidden="true">
        <div className="sunmove">
          <div className="halo" />
          <div className="disc" />
          <div className="disc2" />
        </div>
      </div>
      <svg className="hills" aria-hidden="true" viewBox="0 0 1440 140" preserveAspectRatio="none">
        <path className="h-far" d="M0 70C120 30 220 60 340 45C480 25 560 80 700 62C860 40 960 10 1100 45C1240 80 1340 55 1440 35L1440 140L0 140Z" />
        <path className="h-mid" d="M0 100C140 70 260 105 420 85C580 62 700 110 860 98C1020 86 1160 60 1300 88L1440 96L1440 140L0 140Z" />
        <path className="h-near" d="M0 125C200 108 360 130 560 120C760 108 960 132 1160 118C1280 110 1380 118 1440 114L1440 140L0 140Z" />
      </svg>
      <div className="w-night" aria-hidden="true" />
      <div className="w-dusk" aria-hidden="true" />
      <div className="w-gold" aria-hidden="true" />
      <div className="refl" aria-hidden="true" />
      <div className="fade" aria-hidden="true" />
      <div className="scrim" aria-hidden="true" />
      <div className="wrap hero">
        <div>
          <div className="in eyebrow" style={{ display: 'flex', alignItems: 'center', gap: 12, font: "500 13px 'JetBrains Mono', monospace", letterSpacing: '.06em', color: 'var(--a)' }}>
            <span className="pulse" style={{ width: 9, height: 9, borderRadius: '50%', background: 'var(--a)' }} />
            JUNAID ASHRAF · AVAILABLE FOR OPPORTUNITIES
          </div>
          <h1 className="h1 in d1" style={{ margin: '20px 0', fontWeight: 700, lineHeight: 1.04, letterSpacing: '-.04em' }}>
            Building digital experiences that <span style={{ color: 'var(--a)' }}>make an impact.</span>
            <span className="caret" aria-hidden="true" />
          </h1>
          <p className="in d2" style={{ margin: '0 0 32px', maxWidth: 440, fontSize: 18, color: '#DCE4FA' }}>
            MERN full stack developer and WordPress web designer, working with Robotics, C++, HTML and Python.
          </p>
          <div className="in d3" style={{ display: 'flex', flexWrap: 'wrap', gap: 28, alignItems: 'center' }}>
            <a className="btn" href="#project">
              See my projects <span aria-hidden="true">→</span>
            </a>
            <a href="#contact" style={{ display: 'inline-flex', alignItems: 'center', minHeight: 44, borderBottom: '1px solid #5B6FB0', fontWeight: 500 }}>
              Get in touch
            </a>
          </div>
          <div className="hint in d4" aria-hidden="true">↓ SCROLL</div>
        </div>
      </div>
    </section>
  )
})

export default Hero
