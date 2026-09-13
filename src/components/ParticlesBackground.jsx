import { useEffect, useRef } from 'react'

const PARTICLE_COUNT = Math.min(45, Math.floor(window.innerWidth / 28))

// Particules animées en arrière-plan, dessinées sur un <canvas>.
class Particle {
  constructor(canvas) {
    this.canvas = canvas
    this.reset()
  }

  reset() {
    const { canvas } = this
    this.x = Math.random() * canvas.width
    this.y = Math.random() * canvas.height
    this.size = Math.random() * 1.5 + 0.3
    this.speedX = (Math.random() - 0.5) * 0.4
    this.speedY = (Math.random() - 0.5) * 0.4
    this.opacity = Math.random() * 0.4 + 0.05
    this.color =
      Math.random() > 0.6
        ? `rgba(216,169,127,${this.opacity})`
        : `rgba(245,230,216,${this.opacity * 0.5})`
  }

  update() {
    const { canvas } = this
    this.x += this.speedX
    this.y += this.speedY
    if (this.x < 0 || this.x > canvas.width) this.speedX *= -1
    if (this.y < 0 || this.y > canvas.height) this.speedY *= -1
  }

  draw(ctx) {
    ctx.beginPath()
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
    ctx.fillStyle = this.color
    ctx.fill()
  }
}

export default function ParticlesBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const prefersReducedMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    const ctx = canvas.getContext('2d')
    let particles = []
    let frame

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    particles = Array.from({ length: PARTICLE_COUNT }, () => new Particle(canvas))

    if (prefersReducedMotion) {
      // Affiche une image statique des particules sans animation.
      particles.forEach((particle) => particle.draw(ctx))
      return () => window.removeEventListener('resize', resizeCanvas)
    }

    const drawConnections = () => {
      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(216,169,127,${0.06 * (1 - dist / 120)})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach((particle) => {
        particle.update()
        particle.draw(ctx)
      })
      drawConnections()
      frame = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resizeCanvas)
    }
  }, [])

  return <canvas id="background-particles" ref={canvasRef} />
}
