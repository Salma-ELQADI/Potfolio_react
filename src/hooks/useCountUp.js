import { useEffect, useState } from 'react'

// Anime un nombre de 0 jusqu'à `target` (compteurs du Hero).
// L'animation démarre seulement quand `start` passe à true.
export default function useCountUp(target, start) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!start) return

    const duration = 1500
    const step = target / (duration / 16)
    let current = 0
    let frame

    const update = () => {
      current += step
      if (current < target) {
        setValue(Math.floor(current))
        frame = requestAnimationFrame(update)
      } else {
        setValue(target)
      }
    }

    update()

    return () => cancelAnimationFrame(frame)
  }, [start, target])

  return value
}
