import { useEffect, useRef, useState } from 'react'

export default function VideoPlayer() {
  const ref = useRef(null)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const sync = () => setPaused(v.paused)
    v.addEventListener('play', sync)
    v.addEventListener('pause', sync)
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      v.removeAttribute('autoplay')
      v.pause()
    }
    sync()
    return () => {
      v.removeEventListener('play', sync)
      v.removeEventListener('pause', sync)
    }
  }, [])

  const toggle = () => {
    const v = ref.current
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }

  return (
    <div className="vwrap">
      <video
        ref={ref}
        src="gameplay.mp4"
        poster="gameplay.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="Recording of a Space Shooter match between a purple ship and a teal ship"
        style={{ display: 'block', width: '100%', height: 'auto', aspectRatio: '800 / 464' }}
      />
      <button type="button" className={'vbtn' + (paused ? ' paused' : '')} onClick={toggle} aria-label={(paused ? 'Play' : 'Pause') + ' gameplay video'}>
        <svg className="i-pause" aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z" /></svg>
        <svg className="i-play" aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M4 2l10 6-10 6z" /></svg>
      </button>
    </div>
  )
}
