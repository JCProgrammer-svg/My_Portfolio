import { useEffect, useState } from 'react'

// Returns the href of the nav link whose section is currently in view.
export default function useScrollSpy(hrefs) {
  const [active, setActive] = useState(null)
  useEffect(() => {
    const update = () => {
      let current = null
      hrefs.forEach((href) => {
        const el = document.querySelector(href)
        if (el && el.getBoundingClientRect().top <= innerHeight * 0.4) current = href
      })
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) {
        current = hrefs[hrefs.length - 1]
      }
      setActive(current)
    }
    addEventListener('scroll', update, { passive: true })
    update()
    return () => removeEventListener('scroll', update)
  }, [hrefs])
  return active
}
