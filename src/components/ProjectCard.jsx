import useReveal from '../hooks/useReveal'

// Carte de projet avec effet d'inclinaison 3D (le design est dans le CSS).
export default function ProjectCard({ project, transitionDelay }) {
  const reveal = useReveal({ transitionDelay })

  const handleMouseMove = (event) => {
    const card = reveal.ref.current
    if (!card) return

    const rect = card.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    const cx = rect.width / 2
    const cy = rect.height / 2
    const rotX = ((y - cy) / cy) * -6
    const rotY = ((x - cx) / cx) * 6

    card.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-8px)`
  }

  const handleMouseLeave = () => {
    if (reveal.ref.current) reveal.ref.current.style.transform = ''
  }

  return (
    <div
      ref={reveal.ref}
      className={`project-card${project.featured ? ' featured' : ''} ${reveal.className}`}
      style={reveal.style}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="project-number">{project.number}</div>
      <div className="project-info">
        <h3>{project.name}</h3>
        <p>{project.desc}</p>

        {project.features.length > 0 && (
          <div className="project-features">
            {project.features.map((feature) => (
              <span key={feature}>{feature}</span>
            ))}
          </div>
        )}

        <div className="project-stack">
          {project.stack.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
      </div>
    </div>
  )
}
