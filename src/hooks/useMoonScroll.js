import { useEffect } from 'react'

// Sets --p (0 to 1) on the sky element as the page scrolls, so the moon sets.
export default function useMoonScroll(rootRef, skyRef) {
  useEffect(() => {
    const root = rootRef.current
    const sky = skyRef.current
    if (!root || !sky) return
    let last = ''
    let raf = 0
    const run = () => {
      raf = 0
      const p = Math.max(0, Math.min(1, -root.getBoundingClientRect().top / 380)).toFixed(3)
      if (p !== last) {
        last = p
        sky.style.setProperty('--p', p)
        sky.classList.toggle('done', p === '1.000')
      }
    }
    const update = () => {
      if (!raf) raf = requestAnimationFrame(run)
    }
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    run()
    return () => {
      removeEventListener('scroll', update)
      removeEventListener('resize', update)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [rootRef, skyRef])
}
