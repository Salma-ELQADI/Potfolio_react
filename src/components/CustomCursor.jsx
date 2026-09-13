import { useEffect, useRef } from 'react'

// Curseur personnalisé : un point qui suit la souris et un cercle qui la suit
// avec un léger retard (interpolation). Ajoute la classe "hover" sur les
// éléments interactifs.
export default function CustomCursor() {
  const cursorRef = useRef(null)
  const followerRef = useRef(null)

  useEffect(() => {
    const cursor = cursorRef.current
    const follower = followerRef.current
    if (!cursor || !follower) return

    // Curseur personnalisé uniquement sur les écrans avec souris précise.
    if (!window.matchMedia('(pointer: fine)').matches) {
      cursor.style.display = 'none'
      follower.style.display = 'none'
      return
    }

    let mouseX = 0
    let mouseY = 0
    let followerX = 0
    let followerY = 0
    let frame

    const onMouseMove = (event) => {
      mouseX = event.clientX
      mouseY = event.clientY
      cursor.style.left = `${mouseX}px`
      cursor.style.top = `${mouseY}px`
    }

    const animateFollower = () => {
      followerX += (mouseX - followerX) * 0.12
      followerY += (mouseY - followerY) * 0.12
      follower.style.left = `${followerX}px`
      follower.style.top = `${followerY}px`
      frame = requestAnimationFrame(animateFollower)
    }

    const interactiveSelector =
      'a, button, .project-card, .about-card, .exp-card, .contact-item, .skill-badge'

    const onMouseOver = (event) => {
      if (event.target.closest(interactiveSelector)) {
        cursor.classList.add('hover')
        follower.classList.add('hover')
      }
    }

    const onMouseOut = (event) => {
      if (event.target.closest(interactiveSelector)) {
        cursor.classList.remove('hover')
        follower.classList.remove('hover')
      }
    }

    document.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseover', onMouseOver)
    document.addEventListener('mouseout', onMouseOut)
    frame = requestAnimationFrame(animateFollower)

    return () => {
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseover', onMouseOver)
      document.removeEventListener('mouseout', onMouseOut)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <>
      <div className="cursor" ref={cursorRef} />
      <div className="cursor-follower" ref={followerRef} />
    </>
  )
}
