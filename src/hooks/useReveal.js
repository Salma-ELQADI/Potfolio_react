import { useEffect, useRef, useState } from 'react'

// Reproduit l'animation d'apparition au scroll (.reveal -> .visible).
// Retourne une ref à poser sur l'élément, la classe à appliquer et un style.
export default function useReveal({ delay = 0, transitionDelay } = {}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let timer

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          timer = setTimeout(() => setVisible(true), delay)
          observer.unobserve(el)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' },
    )

    observer.observe(el)

    return () => {
      observer.disconnect()
      clearTimeout(timer)
    }
  }, [delay])

  const style =
    transitionDelay != null ? { transitionDelay: `${transitionDelay}ms` } : undefined

  return {
    ref,
    className: `reveal${visible ? ' visible' : ''}`,
    style,
  }
}
