import { useEffect, useState } from 'react'

// Effet machine à écrire du titre du Hero.
// Alterne écriture / effacement sur une liste de phrases.
export default function useTypewriter(phrases, start = true) {
  const [text, setText] = useState('')

  useEffect(() => {
    if (!start || phrases.length === 0) return

    let phraseIdx = 0
    let charIdx = 0
    let deleting = false
    let timer

    const tick = () => {
      const current = phrases[phraseIdx]
      const speed = deleting ? 50 : 80

      if (!deleting) {
        charIdx += 1
        setText(current.slice(0, charIdx))
        if (charIdx === current.length) {
          deleting = true
          timer = setTimeout(tick, 2000)
          return
        }
      } else {
        charIdx -= 1
        setText(current.slice(0, charIdx))
        if (charIdx === 0) {
          deleting = false
          phraseIdx = (phraseIdx + 1) % phrases.length
        }
      }

      timer = setTimeout(tick, speed)
    }

    tick()

    return () => clearTimeout(timer)
  }, [phrases, start])

  return text
}
