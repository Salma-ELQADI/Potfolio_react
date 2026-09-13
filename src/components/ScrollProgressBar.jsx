import { useEffect, useRef } from 'react'

// Fine barre de progression affichée en haut de la page au scroll.
export default function ScrollProgressBar() {
  const barRef = useRef(null)

  useEffect(() => {
    const bar = barRef.current
    if (!bar) return

    const onScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.body.scrollHeight - window.innerHeight
      const scrollPct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0
      bar.style.width = `${scrollPct}%`
    }

    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return <div ref={barRef} className="scroll-progress" aria-hidden="true" />
}